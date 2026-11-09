/** 阅读书目条目 */
export interface Book {
  title: string
  url: string
  source?: string
  quotes: string[]
}

/** 阅读数据（书摘集合） */
export const books: Book[] = [
  {
    title: '反对本本主义',
    url: 'https://maoxuan.app/articles/oppose-book-worship',
    source: '《毛泽东选集》',
    quotes: ['没有调查就没有发言权。'],
  },
  {
    title: '实践论',
    url: 'https://maoxuan.app/articles/on-practice',
    source: '《毛泽东选集》',
    quotes: ['通过实践而发现真理，又通过实践而证实真理和发展真理。'],
  },
  {
    title: '矛盾论',
    url: 'https://maoxuan.app/articles/on-contradiction',
    source: '《毛泽东选集》',
    quotes: [
      '事物矛盾的法则，即对立统一的法则，是自然和社会的根本法则，因而也是思维的根本法则。',
      '矛盾的斗争则是不断的，不管在它们共居的时候，或者在它们互相转化的时候，都有斗争的存在，尤其是在它们互相转化的时候，斗争的表现更为显著，这又是矛盾的普遍性和绝对性。当着我们研究矛盾的特殊性和相对性的时候，要注意矛盾和矛盾方面的主要的和非主要的区别；当着我们研究矛盾的普遍性和斗争性的时候，要注意矛盾的各种不同的斗争形式的区别。否则就要犯错误。',
    ],
  },
]
