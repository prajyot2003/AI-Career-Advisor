import React, { useState } from "react";
import { getAssessmentResult } from "../googleai/vertexApi";

const ASSESSMENT_TYPES = [
  { id: "aptitude", label: "Aptitude Test" },
  { id: "personality", label: "Personality Test (Big Five)" },
  { id: "interest", label: "Career Interest Inventory (RIASEC)" },
];

export default function SkillAssessment() {
  const [selectedTest, setSelectedTest] = useState(ASSESSMENT_TYPES[0].id);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  // Fetch questions for selected test (mock or Vertex AI prompt)
  const loadQuestions = () => {
    // Here, we simulate fetching questions — replace this with Vertex AI call if desired
    const sampleQuestions = {
      aptitude: [
        { id: 1, text: "Solve 12 + 25", options: ["35","37","38","40"], correct: "37" },
        { id: 2, text: "What is 7 x 6?", options: ["42","36","48","40"], correct: "42" },
      ],
      personality: [
        { id: 3, text: "I enjoy social gatherings.", options: ["Strongly Agree","Agree","Neutral","Disagree","Strongly Disagree"] },
        { id: 4, text: "I prefer structured routines.", options: ["Strongly Agree","Agree","Neutral","Disagree","Strongly Disagree"] },
      ],
      interest: [
        { id: 5, text: "Do you like solving complex problems?", options: ["Yes","No","Sometimes"] },
        { id: 6, text: "Are you interested in creative arts?", options: ["Yes","No","Sometimes"] },
      ],
    };
    setQuestions(sampleQuestions[selectedTest]);
    setAnswers({});
    setResult(null);
  };

  // Update answer state
  const handleAnswer = (qid, val) => {
    setAnswers(prev => ({ ...prev, [qid]: val }));
  };

  // Submit test for AI evaluation via Vertex AI
  const handleSubmit = async () => {
    // Prepare input for Vertex AI
    const payload = {
      testType: selectedTest,
      answers: answers,
    };
    const res = await getAssessmentResult(JSON.stringify(payload));
    setResult(res);
  };

  // Load questions when selectedTest changes
  React.useEffect(() => {
    loadQuestions();
  }, [selectedTest]);

  return (
    <div>
      <h2>Skill Assessment</h2>
      <label>
        Select Test: 
        <select value={selectedTest} onChange={e => setSelectedTest(e.target.value)}>
          {ASSESSMENT_TYPES.map(t => (
            <option key={t.id} value={t.id}>{t.label}</option>
          ))}
        </select>
      </label>

      <div>
        {questions.map(q => (
          <div key={q.id}>
            <p>{q.text}</p>
            {q.options.map(opt => (
              <label key={opt}>
                <input 
                  type="radio" 
                  name={`question_${q.id}`} 
                  value={opt} 
                  checked={answers[q.id] === opt} 
                  onChange={() => handleAnswer(q.id, opt)} 
                />
                {opt}
              </label>
            ))}
          </div>
        ))}
      </div>

      <button 
        onClick={handleSubmit} 
        disabled={questions.length === 0 || Object.keys(answers).length !== questions.length}
      >
        Submit Assessment
      </button>

      {result && (
        <div>
          <h3>Assessment Result</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
