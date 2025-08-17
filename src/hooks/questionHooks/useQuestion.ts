import { useQuery } from "@tanstack/react-query";
interface questionType{
    qId:number;
    question:string;
    options:string[];
    type:string;

}
interface CachedQuestions {
    questionSet: questionType[];
}
export const useQuestion = () => {
  const {
    data: questions,
    isLoading,
    isError,
    error,
  } = useQuery<CachedQuestions>({
    queryKey: ["questions"],
    queryFn: async () => {
      if (!navigator.onLine) {
        throw new Error("Offline , not fetching");
      }
      return { questionSet: [] };
    },
    staleTime:Infinity,
    networkMode:"offlineFirst",
  });
  console.log(questions);
  return{questions,isLoading,error,isError};
};
