import introductionLesson from "@/content/python/introduction";
import variablesLesson from "@/content/python/variables";
import dataTypesLesson from "@/content/python/data-types";
import numbersLesson from "@/content/python/numbers";
import stringsLesson from "@/content/python/strings";
import stringFormattingLesson from "@/content/python/string-formatting";
import userInputLesson from "@/content/python/user-input";
import booleansOperatorsLesson from "@/content/python/booleans-operators";
import conditionsLesson from "@/content/python/conditions";
import loopsLesson from "@/content/python/loops";
import functionsLesson from "@/content/python/functions";
import listsLesson from "@/content/python/lists";
import tuplesLesson from "@/content/python/tuples";
import setsLesson from "@/content/python/sets";
import dictionariesLesson from "@/content/python/dictionaries";
import comprehensionsLesson from "@/content/python/comprehensions";
import scopeLesson from "@/content/python/scope";
import lambdaSortingLesson from "@/content/python/lambda-sorting";
import modulesLesson from "@/content/python/modules";
import errorsLesson from "@/content/python/errors";
import classesLesson from "@/content/python/classes";
import inheritanceLesson from "@/content/python/inheritance";
import iteratorsGeneratorsLesson from "@/content/python/iterators-generators";
import datesLesson from "@/content/python/dates";
import jsonLesson from "@/content/python/json";
import regularExpressionsLesson from "@/content/python/regular-expressions";
import filesLesson from "@/content/python/files";

// The Python course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "python",
  name: "Python",
  tagline: "Write clear, useful programs",
  description: "From your first line to data, functions, classes and files.",
  sections: [
    {
      title: "Basics",
      lessons: [introductionLesson, variablesLesson, dataTypesLesson, numbersLesson, stringsLesson, stringFormattingLesson, userInputLesson, booleansOperatorsLesson, conditionsLesson, loopsLesson, functionsLesson],
    },
    {
      title: "Collections",
      lessons: [listsLesson, tuplesLesson, setsLesson, dictionariesLesson, comprehensionsLesson],
    },
    {
      title: "Going deeper",
      lessons: [scopeLesson, lambdaSortingLesson, modulesLesson, errorsLesson],
    },
    {
      title: "Objects",
      lessons: [classesLesson, inheritanceLesson, iteratorsGeneratorsLesson],
    },
    {
      title: "Working with data",
      lessons: [datesLesson, jsonLesson, regularExpressionsLesson, filesLesson],
    },
  ],
};

export default course;
