export class UnionFind {
  constructor(words) {
    this.parent = {};
    this.rank = {};
    for (const w of words) {
      this.parent[w] = w;
      this.rank[w] = 0;
    }
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]);
    }
    return this.parent[x];
  }

  union(x, y) {
    const rx = this.find(x);
    const ry = this.find(y);
    if (rx === ry) return;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else { this.parent[ry] = rx; this.rank[rx]++; }
  }

  allConnected(words) {
    if (words.length < 2) return true;
    const root = this.find(words[0]);
    return words.every(w => this.find(w) === root);
  }
}

export function buildUF(groups) {
  const allWords = groups.flatMap(g => g.words);
  const uf = new UnionFind(allWords);
  for (const group of groups) {
    for (let i = 1; i < group.words.length; i++) {
      uf.union(group.words[0], group.words[i]);
    }
  }
  return uf;
}
