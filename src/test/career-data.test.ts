import {describe,it,expect} from 'vitest';
import {scoreAnswers,courseProgress,initialState} from '@/lib/career-data';
describe('CareerPath progress',()=>{
it('scores each correct aptitude answer and rejects incorrect answers',()=>{expect(scoreAnswers(initialState.questions,[2,1,2,2,1])).toBe(100);expect(scoreAnswers(initialState.questions,[0,0,0,0,0])).toBe(0);expect(scoreAnswers(initialState.questions,[2,1,0,0,0])).toBe(40)});
it('tracks only completed lessons in the matching course',()=>{const course=initialState.courses[0];if(!course)throw new Error('Missing course');expect(courseProgress(course,['web-0','web-1','python-0'])).toBe(40);expect(courseProgress(course,['web-0','web-0'])).toBe(20)});
it('handles no assessment questions without invalid scores',()=>{expect(scoreAnswers([],[])).toBe(0)})
});
