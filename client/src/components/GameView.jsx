import { useReducer, useEffect, useState } from 'react';
import { buildUF } from '../utils/unionFind';
import { shuffle } from '../utils/puzzle';
import WordTile from './WordTile';
import SolvedGroup from './SolvedGroup';
import ScoreDisplay from './ScoreDisplay';
import GroupSizeHints from './GroupSizeHints';
import SubmitButton from './SubmitButton';
import LabelReveal from './LabelReveal';

const init = (puzzle) => ({
  puzzle,
  tileOrder: shuffle(puzzle.groups.flatMap(g => g.words)),
  selectedWords: new Set(),
  solvedGroups: [],
  score: 0,
  wrongGuesses: 0,
  wrongWords: new Set(),
  pendingLabel: null,
  done: false,
});

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE': {
      const sel = new Set(state.selectedWords);
      sel.has(action.word) ? sel.delete(action.word) : sel.add(action.word);
      return { ...state, selectedWords: sel, wrongWords: new Set() };
    }

    case 'SUBMIT': {
      const { puzzle, selectedWords, solvedGroups } = state;
      const selected = [...selectedWords];
      const solvedPositions = new Set(solvedGroups.map(g => g.position));
      const remainingGroups = puzzle.groups.filter(g => !solvedPositions.has(g.position));

      const uf = buildUF(remainingGroups);
      const allSameGroup = uf.allConnected(selected);
      const matchedGroup = allSameGroup
        ? remainingGroups.find(
            g => g.size === selected.length && selected.every(w => g.words.includes(w))
          )
        : null;

      if (matchedGroup) {
        const newSolved = [...solvedGroups, matchedGroup];
        const done = newSolved.length === puzzle.groups.length;
        return {
          ...state,
          solvedGroups: newSolved,
          selectedWords: new Set(),
          wrongWords: new Set(),
          score: state.score + matchedGroup.points,
          pendingLabel: matchedGroup.hintLabel,
          done,
        };
      }

      return {
        ...state,
        wrongGuesses: state.wrongGuesses + 1,
        score: state.score - 50,
        wrongWords: new Set(selected),
        selectedWords: new Set(),
      };
    }

    case 'CLEAR_LABEL':
      return { ...state, pendingLabel: null };

    default:
      return state;
  }
}

export default function GameView({ puzzle }) {
  const [state, dispatch] = useReducer(reducer, puzzle, init);
  const { tileOrder, selectedWords, solvedGroups, score, wrongGuesses, wrongWords, pendingLabel, done } = state;

  const solvedWords = new Set(solvedGroups.flatMap(g => g.words));
  const remainingTiles = tileOrder.filter(w => !solvedWords.has(w));

  const solvedPositions = new Set(solvedGroups.map(g => g.position));
  const remainingGroups = puzzle.groups.filter(g => !solvedPositions.has(g.position));
  const canSubmit = remainingGroups.some(g => g.size === selectedWords.size);

  const activeHint = solvedGroups.length > 0
    ? solvedGroups[solvedGroups.length - 1].hintLabel
    : null;

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-12 px-4">
      <h1 className="font-garamond font-light text-6xl tracking-wide text-slate-900 mb-1">Adrift</h1>
      <p className="font-raleway font-light text-xs text-slate-400 tracking-[0.25em] uppercase mb-8">get my drift?</p>

      <div className="w-full max-w-lg flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <ScoreDisplay score={score} wrongGuesses={wrongGuesses} />
          <GroupSizeHints groups={puzzle.groups} solvedGroups={solvedGroups} />
        </div>

        {solvedGroups.length > 0 && (
          <div className="flex flex-col gap-2">
            {solvedGroups.map((g) => (
              <SolvedGroup
                key={g.position}
                group={g}
                revealed={g.hintLabel}
              />
            ))}
          </div>
        )}

        {!done && activeHint && (
          <div className="flex items-center gap-3 py-1">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="font-raleway font-light text-xs tracking-[0.3em] uppercase text-slate-400">
              {activeHint}
            </span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>
        )}

        {!done && (
          <>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {remainingTiles.map(word => (
                <WordTile
                  key={word}
                  word={word}
                  selected={selectedWords.has(word)}
                  wrong={wrongWords.has(word)}
                  onClick={() => dispatch({ type: 'TOGGLE', word })}
                />
              ))}
            </div>

            <div className="flex justify-center pt-2">
              <SubmitButton
                enabled={canSubmit}
                onClick={() => dispatch({ type: 'SUBMIT' })}
              />
            </div>
          </>
        )}

        {done && (
          <div className="text-center py-8">
            <p className="font-garamond font-light text-3xl text-slate-800 mb-2">You got it.</p>
            <p className="font-raleway font-light text-slate-500 text-sm">Final score: <span className="font-semibold text-slate-800">{score}</span></p>
          </div>
        )}
      </div>

      <LabelReveal label={pendingLabel} onDone={() => dispatch({ type: 'CLEAR_LABEL' })} />
    </div>
  );
}
