import { afterEach, describe, expect, it, vi } from 'vitest';
import * as difficultyAdapter from '../difficultyAdapter';
import {
  generateStoryProblem,
  STORY_PROBLEM_NAMES,
  STORY_PROBLEM_QUANTITIES,
} from '../storyProblemGenerator';

describe('generateStoryProblem', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('uses the existing addition level settings', () => {
    const settings = {
      enabledOperations: { add: true },
      maxValue: 300,
      addSubMode: 'beyond',
      beyondDigits: 'hundreds',
    };

    for (let i = 0; i < 20; i++) {
      const problem = generateStoryProblem(settings);
      const [a, b] = problem.operands;

      expect(problem.operation).toBe('addition');
      expect(problem.answer).toBe(a + b);
      expect(problem.answer).toBeLessThanOrEqual(300);
      expect(a).toBeGreaterThanOrEqual(100);
      expect(b).toBeGreaterThanOrEqual(100);
      expect(problem.question).toContain('Hoeveel');
      expect(STORY_PROBLEM_NAMES).toContain(problem.name);
    }
  });

  it('uses the existing subtraction level settings', () => {
    const settings = {
      enabledOperations: { sub: true },
      maxValue: 100,
      addSubMode: 'within',
    };

    for (let i = 0; i < 20; i++) {
      const problem = generateStoryProblem(settings);
      const [a, b] = problem.operands;

      expect(problem.operation).toBe('subtraction');
      expect(problem.answer).toBe(a - b);
      expect(problem.answer).toBeGreaterThanOrEqual(0);
      expect(Math.floor(a / 10)).toBe(Math.floor(problem.answer / 10));
    }
  });

  it('returns operands for subtraction with hundreds', () => {
    const settings = {
      enabledOperations: { sub: true },
      maxValue: 500,
      addSubMode: 'beyond',
      beyondDigits: 'hundreds',
    };

    for (let i = 0; i < 20; i++) {
      const problem = generateStoryProblem(settings);
      const [a, b] = problem.operands;

      expect(problem.operation).toBe('subtraction');
      expect(problem.answer).toBe(a - b);
      expect(a).toBeGreaterThanOrEqual(200);
      expect(b).toBeGreaterThanOrEqual(100);
      expect(STORY_PROBLEM_NAMES).toContain(problem.name);
    }
  });

  it('uses only the selected table level for multiplication', () => {
    const settings = {
      enabledOperations: { mul: true },
      mulTables: 'medium',
      maxValue: 5,
      addSubMode: 'within',
      beyondDigits: 'hundreds',
    };

    for (let i = 0; i < 20; i++) {
      const problem = generateStoryProblem(settings);
      const [groups, amountPerGroup] = problem.operands;

      expect(problem.operation).toBe('multiplication');
      expect(problem.answer).toBe(groups * amountPerGroup);
      expect([3, 4, 6, 7, 8, 9]).toContain(amountPerGroup);
    }
  });

  it('varies multiplication stories with other groups and objects', () => {
    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.99);
    const problem = generateStoryProblem({
      enabledOperations: { mul: true },
      mulTables: 'easy',
    });
    randomSpy.mockRestore();

    expect(problem.question).toContain('10 tassen');
    expect(problem.question).toContain('Elke tas bevat 10 kaarten');
  });

  it('generates exact division stories from the selected tables', () => {
    const settings = {
      enabledOperations: { div: true },
      mulTables: 'medium',
    };

    for (let i = 0; i < 20; i++) {
      const problem = generateStoryProblem(settings);
      const [total, groups] = problem.operands;

      expect(problem.operation).toBe('division');
      expect(total % groups).toBe(0);
      expect(problem.answer).toBe(total / groups);
      expect([3, 4, 6, 7, 8, 9]).toContain(groups);
    }
  });

  it('uses a plausible action for large numbers of apples', () => {
    vi.spyOn(difficultyAdapter, 'generateMathProblem').mockReturnValue({
      type: 'subtraction',
      operands: [500, 254],
      answer: 246,
    });
    vi.spyOn(Math, 'random').mockReturnValue(0);

    const problem = generateStoryProblem({ enabledOperations: { sub: true } });
    expect(problem.question).toContain('In de boomgaard liggen 500 appels.');
    expect(problem.question).toContain('haalt er 254 weg voor de verkoop');
    expect(problem.question).not.toContain('eet');
  });

  it('creates coherent singular and plural stories for every object and operation', () => {
    const generator = vi.spyOn(difficultyAdapter, 'generateMathProblem');
    const random = vi.spyOn(Math, 'random');
    const cases = [
      { type: 'addition', operation: 'add', operands: [1, 1], answer: 2 },
      { type: 'subtraction', operation: 'sub', operands: [500, 254], answer: 246 },
      { type: 'multiplication', operation: 'mul', operands: [2, 1], answer: 2 },
      { type: 'division', operation: 'div', operands: [20, 1], answer: 20 },
    ];

    for (const [index, quantity] of STORY_PROBLEM_QUANTITIES.entries()) {
      for (const { type, operation, operands, answer } of cases) {
        generator.mockReturnValue({ type, operands, answer });
        random.mockReset()
          .mockReturnValueOnce(0)
          .mockReturnValueOnce((index + 0.5) / STORY_PROBLEM_QUANTITIES.length);
        const problem = generateStoryProblem({
          enabledOperations: { [operation]: true },
        });

        expect(problem.answer).toBe(answer);
        expect(problem.question).toContain(quantity.plural);
        expect(problem.question).not.toContain('undefined');
        if (type === 'addition') {
          expect(problem.question).toContain(`ligt 1 ${quantity.singular}`);
        } else if (type === 'multiplication') {
          expect(problem.question).toContain(`bevat 1 ${quantity.singular}`);
        } else if (type === 'division') {
          expect(problem.question).toMatch(/in (elk|elke) (doos|zak|mand|tas|krat)\?/);
        }
      }
    }
  });

  it('rejects settings without a selected arithmetic operation', () => {
    expect(() =>
      generateStoryProblem({ enabledOperations: { money: true } }),
    ).toThrow('Verhaaltjessommen vereisen minstens één bewerking.');
  });
});
