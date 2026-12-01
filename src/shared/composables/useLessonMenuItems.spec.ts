/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import { describe, expect, it } from 'vitest'
import { useLessonMenuItems } from '@/shared/composables/useLessonMenuItems'
import { verbsMock } from '@/shared/constants/testsVerbsMock'

// TODO: test, need to fix after logic canging
// describe('useLessonMenuItems', () => {
//   it('generates correct number of lessons based on vocabulary size (10 items per lesson)', () => {
//     const { lessonMenuItems: lessons10 } = useLessonMenuItems(verbsMock)
//     expect(lessons10.value).toHaveLength(1)

//     const vocab20 = Array.from({ length: 20 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems: lessons20 } = useLessonMenuItems(vocab20)
//     expect(lessons20.value).toHaveLength(2)

//     const vocab35 = Array.from({ length: 35 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems: lessons35 } = useLessonMenuItems(vocab35)
//     expect(lessons35.value).toHaveLength(4)
//   })

//   it('generates lesson items with required properties', () => {
//     const { lessonMenuItems } = useLessonMenuItems(verbsMock)
//     const lesson = lessonMenuItems.value[0]

//     expect(lesson).toHaveProperty('label')
//     expect(lesson).toHaveProperty('index')
//     expect(lesson).toHaveProperty('link')

//     expect(typeof lesson.label).toBe('string')
//     expect(typeof lesson.index).toBe('string')
//     expect(typeof lesson.link).toBe('string')
//   })

//   it('generates unique sequential indices for each lesson', () => {
//     const mockVocab = Array.from({ length: 35 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems } = useLessonMenuItems(mockVocab)
//     const result = lessonMenuItems.value

//     result.forEach((lesson, idx) => {
//       expect(lesson.index).toBe(`1-${idx + 1}`)
//     })
//   })

//   it('generates unique sequential lesson numbers in routes', () => {
//     const mockVocab = Array.from({ length: 35 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems } = useLessonMenuItems(mockVocab)
//     const result = lessonMenuItems.value

//     // Check that each route contains sequential numbers
//     result.forEach((lesson, idx) => {
//       const expectedNumber = idx + 1
//       expect(lesson.link).toContain(`/${expectedNumber}`)
//     })
//   })

//   it('generates unique routes for each lesson', () => {
//     const mockVocab = Array.from({ length: 25 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems } = useLessonMenuItems(mockVocab)
//     const result = lessonMenuItems.value

//     result.forEach((lesson, idx) => {
//       expect(lesson.link).toBe(`/unregel-verben-a1/${idx + 1}`)
//     })

//     // Ensure all links are unique
//     const links = result.map((l) => l.link)
//     expect(new Set(links).size).toBe(links.length)
//   })

//   it('handles empty vocabulary list by returning empty result', () => {
//     const { lessonMenuItems } = useLessonMenuItems([])
//     expect(lessonMenuItems.value).toHaveLength(0)
//   })

//   it('works with single item vocabulary', () => {
//     const mockVocab = [{ id: 1 }]
//     const { lessonMenuItems } = useLessonMenuItems(mockVocab)
//     const result = lessonMenuItems.value

//     expect(result).toHaveLength(1)
//     expect(result[0].index).toBe('1-1')
//     expect(result[0].link).toBe('/unregel-verben-a1/1')
//   })

//   it('handles exact multiple of 10 items', () => {
//     const mockVocab = Array.from({ length: 30 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems } = useLessonMenuItems(mockVocab)
//     const result = lessonMenuItems.value

//     expect(result).toHaveLength(3)
//   })

//   it('handles vocabulary with remainder items', () => {
//     const mockVocab = Array.from({ length: 23 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems } = useLessonMenuItems(mockVocab)
//     const result = lessonMenuItems.value

//     expect(result).toHaveLength(3)
//   })

//   it('works with any generic data type', () => {
//     // Test with strings
//     const stringList = Array.from({ length: 15 }, (_, i) => `word-${i}`)
//     const { lessonMenuItems: strLessons } = useLessonMenuItems(stringList)
//     expect(strLessons.value).toHaveLength(2)

//     // Test with numbers
//     const numberList = Array.from({ length: 12 }, (_, i) => i)
//     const { lessonMenuItems: numLessons } = useLessonMenuItems(numberList)
//     expect(numLessons.value).toHaveLength(2)

//     // Test with mixed objects
//     const objectList = Array.from({ length: 15 }, (_, i) => ({ id: i, name: `item-${i}` }))
//     const { lessonMenuItems: objLessons } = useLessonMenuItems(objectList)
//     expect(objLessons.value).toHaveLength(2)
//   })

//   it('generates non-empty labels for all lessons', () => {
//     const mockVocab = Array.from({ length: 35 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems } = useLessonMenuItems(mockVocab)
//     const result = lessonMenuItems.value

//     result.forEach((lesson) => {
//       expect(lesson.label.length).toBeGreaterThan(0)
//     })
//   })

//   it('generates consistent link format for all lessons', () => {
//     const mockVocab = Array.from({ length: 35 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems } = useLessonMenuItems(mockVocab)
//     const result = lessonMenuItems.value

//     result.forEach((lesson) => {
//       // Link should start with /unregel-verben-a1/ and end with a number
//       expect(lesson.link.startsWith('/unregel-verben-a1/')).toBe(true)
//     })
//   })

//   it('generates consistent index format for all lessons', () => {
//     const mockVocab = Array.from({ length: 35 }, (_, i) => ({ id: i }))
//     const { lessonMenuItems } = useLessonMenuItems(mockVocab)
//     const result = lessonMenuItems.value
//     result.forEach((lesson) => {
//       // Index should start with '1-' and contain only numbers and dash
//       expect(lesson.index.startsWith('1-')).toBe(true)
//     })
//   })
// })
