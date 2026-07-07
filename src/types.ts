/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StudentInfo {
  name: string;
  grade: string;
  class: string;
  seatNumber: string;
}

export interface Question {
  id: number;
  unit: 1 | 2; // 1: Unit One (الفترات والعمليات والأسس), 2: Unit Two (التحليل وتطبيقاته)
  topic: string; // Arabic name of the topic
  questionText: string; // The textual part of the question
  mathExpression?: string; // Left-to-right formatted equation or expression
  options: string[]; // Exactly 4 choices
  correctAnswerIndex: number; // Index 0-3 of the correct answer
  hint?: string; // Optional explanation or hint
}

export interface QuizSession {
  id: string; // Unique Certificate ID
  studentInfo: StudentInfo;
  score: number; // Correct answers
  totalQuestions: number;
  percentage: number;
  performanceLevel: PerformanceLevel;
  date: string;
  time: string;
  answers: Record<number, number>; // questionId -> selectedOptionIndex
}

export type PerformanceLevel = 'Excellent' | 'VeryGood' | 'Good' | 'NeedsImprovement';

export interface QuizConfig {
  mode: 'comprehensive' | 'unit1' | 'unit2';
  totalQuestions: number;
}
