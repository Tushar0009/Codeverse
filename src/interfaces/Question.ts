import TestCases from "./TestCaes";

export default interface Question {
  id: number;
  title: string;
  description: string;
  input: string;
  output: string;
  constraints: string;
  visibleTestcases: TestCases[];
  HiddenTestcases: TestCases[];
}
