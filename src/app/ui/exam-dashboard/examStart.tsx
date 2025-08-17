"use client";

import Button from "@/components/button/button";
import CodeEditor from "@/components/textarea/textarea";
import { useAnswer } from "@/hooks/answerHooks/useAnswer";
import { useOfflineCheck } from "@/hooks/checkInternetHooks/useOfflineCheck";
import { useQuestion } from "@/hooks/questionHooks/useQuestion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
export default function Exam() {
  const { questions, isLoading, isError, error } = useQuestion();
  const [isOpenText, setIsOpenText] = useState<boolean>(false);
  const [codeText, setCodeText] = useState<string>("");
  const { isOffline, isOfflineNav } = useOfflineCheck();
  const sendAnswer = useAnswer();
  const [answers, setAnswers] = useState<Record<number, string>>(() => {
    if (typeof window !== "undefined") {
      const savedAnswers = localStorage.getItem("examAnswer");
      return savedAnswers ? JSON.parse(savedAnswers) : {};
    }
    return {};
  });
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const prevOffline = useRef(isOffline);
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      prevOffline.current = isOffline;
      return;
    }
    if (prevOffline.current && !isOffline) {
      console.log(isOffline);
      console.log("Submitted answer");
      sendAnswer.mutate(answers, {
        onSuccess: () => {
          console.log("Answer submitted");
          router.push("/login");
        },
      });
    }
    prevOffline.current = isOffline;
  }, [isOffline]);

  if (isLoading) {
    return <div>Loading questions...</div>;
  }

  if (isError || !questions || !questions.questionSet) {
    return (
      <div>
        Could not retrieve questions. Please ensure you are online and have
        fetched data.
      </div>
    );
  }
  const handleCode = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCodeText(event.target.value);
  };
  const currentQuestion = questions.questionSet[currentIndex];
  const selectOption = (select: string) => {
    setAnswers((prev) => {
      const updated = {
        ...prev,
        [currentQuestion.qId]: select,
      };
      if (typeof window !== "undefined") {
        localStorage.setItem("examAnswer", JSON.stringify(updated));
      }
      return updated;
    });
  };

  return (
    <div className="">
      <div className="p-6 max-w-full mx-auto">
        <h2 className="text-xl font-bold mb-4">
          Question {currentIndex + 1} of {questions?.questionSet.length}
        </h2>
        <h1 className="mb-4 font-semibold text-2xl ">
          {currentQuestion?.question}
        </h1>
        {currentQuestion.type === "mcq" ? (
          <div className="space-y-2 w-xl">
            {currentQuestion?.options.map((opt, idx) => (
              <div key={idx} className="flex-col items-center justify-center">
                <button
                  key={idx}
                  className={`block w-full p-3 overflow-auto rounded-md border ${
                    answers[currentQuestion.qId] === opt
                      ? "bg-green-500"
                      : "bg-white"
                  }`}
                  onClick={() => {
                    // console.log(idx);
                    selectOption(opt);
                  }}
                >
                  {opt}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2 w-xl">
            <CodeEditor value={codeText} onChange={handleCode} />
          </div>
        )}
        <div className="flex items-center justify-start  mt-6">
          <Button
            hidden={currentIndex === 0}
            isPending={currentIndex === 0}
            onClick={() => setCurrentIndex((prev) => prev - 1)}
            className="px-4 py-2 bg-gray-300 rounded"
            text={"Prev"}
            children={undefined}
          />
          <Button
            hidden={currentIndex + 1 === questions.questionSet.length}
            isPending={
              questions && questions.questionSet
                ? currentIndex === questions?.questionSet.length - 1
                : true
            }
            text="Next"
            onClick={() => {
              setCurrentIndex((prev) => prev + 1);
              setIsOpenText(false);
            }}
            className="px-4 py-2 ml-10 bg-blue-600 text-white rounded"
            children={undefined}
          />
          {currentQuestion.type === "code" && (
            <Button
              isPending={false}
              text={"Save"}
              onClick={() => {
                selectOption(codeText);
              }}
              className={"px-4 py-2 ml-10 bg-blue-600 text-white rounded"}
              children={undefined}
            />
          )}
        </div>
      </div>
    </div>
  );
}
