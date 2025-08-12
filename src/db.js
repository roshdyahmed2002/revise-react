const posts = [
  {
    id: 1,
    title: "First Post",
    content: "This is the first post content.",
    reactions: [
      { id: 1, title: "Like" },
      { id: 2, title: "Love" }
    ]
  },
  {
    id: 2,
    title: "Second Post",
    content: "This is the second post content.",
    reactions: [
      { id: 1, title: "Like" },
      { id: 3, title: "Wow" }
    ]
  },
  {
    id: 3,
    title: "Third Post",
    content: "This is the third post content.",
    reactions: [
      { id: 4, title: "Sad" }
    ]
  }
];

export const reactions = [
  { id: 1, title: "Like" },
  { id: 2, title: "Love" },
  { id: 3, title: "Wow" },
  { id: 4, title: "Sad" }
]
export default posts    