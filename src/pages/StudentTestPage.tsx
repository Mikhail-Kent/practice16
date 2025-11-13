/** @jsxImportSource @emotion/react */
import React, { useEffect, useState } from "react";
import styled from "@emotion/styled";
import { useParams } from "react-router-dom";

const QuestionsList = styled.ol`
  display: grid;
  gap: 16px;
  padding-left: 20px;
  margin: 0;
`;

const QuestionCard = styled.li`
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 16px;
  background: #fff;
`;

const QuestionText = styled.div`
  margin-bottom: 8px;
  font-weight: 600;
  line-height: 1.35;
`;

const OptionsList = styled.ul`
  list-style: none;
  padding: 0;
  display: grid;
  gap: 8px;
  margin: 0;
`;

const OptionLabel = styled.label`
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;

  input {
    cursor: pointer;
  }
`;

const Container = styled.div`
  padding: 24px;
  max-width: 800px;
  margin: 0 auto;
`;

const StudentTestPage: React.FC = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [questions, setQuestions] = useState<any[]>([]);

  useEffect(() => {
    fetch("/data/questions.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const testId = Number(id);
  if (Number.isNaN(testId)) return <p>Неверный ID</p>;
  if (loading) return <p>Загрузка…</p>;
  if (error) return <p style={{ color: "red" }}>Ошибка: {error}</p>;

  const filtered = questions.filter((q) => q.testId === testId);
  if (filtered.length === 0) return <p>Вопросы не найдены</p>;

  return (
    <Container>
      <h1>Тест {testId}</h1>

      <QuestionsList>
        {filtered.map((q) => (
          <QuestionCard key={q.id}>
            <QuestionText>{q.text}</QuestionText>

            {q.type === "multiple" && (
              <OptionsList>
                {(q.options ?? []).map((opt: string, idx: number) => (
                  <li key={idx}>
                    <OptionLabel>
                      <input
                        type="checkbox"
                        aria-label={`Вопрос ${q.id}: вариант ${idx + 1}`}
                      />
                      <span>{opt}</span>
                    </OptionLabel>
                  </li>
                ))}
              </OptionsList>
            )}

            {q.type === "single" && (
              <OptionsList>
                {(q.options ?? []).map((opt: string, idx: number) => (
                  <li key={idx}>
                    <OptionLabel>
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        aria-label={`Вопрос ${q.id}: вариант ${idx + 1}`}
                      />
                      <span>{opt}</span>
                    </OptionLabel>
                  </li>
                ))}
              </OptionsList>
            )}

            {q.type === "text" && (
              <div>
                <textarea rows={3} style={{ width: "100%" }} />
              </div>
            )}
          </QuestionCard>
        ))}
      </QuestionsList>
    </Container>
  );
};

export default StudentTestPage;
