class Post {
  constructor(id, name, author, text, dateAdd, likeCount) {
    this.id = id;
    this.name = name;
    this.author = author;
    this.text = text;
    this.dateAdd = dateAdd;
    this.likesCount = likeCount;
  }

  updateText(newText) {
    return (this.text = newText);
  }

  addLike() {
    this.likesCount++;
  }

  removeLike() {
    this.likesCount--;
  }

  set likesCount(like) {
    if (like < 0) {
      throw new RangeError('Uncorect value');
    }

    this._likeCount = like;
  }

  get likesCount() {
    return this._likeCount;
  }
}

const Post1 = new Post(
  1,
  'Flower',
  'Unknown',
  'Very cool flower',
  '15.08.2026',
  200
);

console.log(Post1);

Post1.updateText('VERYYY COOL FLOWERS');

console.log(Post1);

Post1.addLike();
