import introductionLesson from "@/content/javascript/introduction";
import variablesLesson from "@/content/javascript/variables";
import dataTypesLesson from "@/content/javascript/data-types";
import operatorsLesson from "@/content/javascript/operators";
import conditionsLesson from "@/content/javascript/conditions";
import loopsLesson from "@/content/javascript/loops";
import functionsLesson from "@/content/javascript/functions";
import stringsLesson from "@/content/javascript/strings";
import numbersMathLesson from "@/content/javascript/numbers-math";
import arraysLesson from "@/content/javascript/arrays";
import arrayMethodsLesson from "@/content/javascript/array-methods";
import objectsLesson from "@/content/javascript/objects";
import destructuringLesson from "@/content/javascript/destructuring";
import jsonLesson from "@/content/javascript/json";
import datesLesson from "@/content/javascript/dates";
import mapsSetsLesson from "@/content/javascript/maps-sets";
import scopeLesson from "@/content/javascript/scope";
import closuresLesson from "@/content/javascript/closures";
import thisLesson from "@/content/javascript/this";
import classesLesson from "@/content/javascript/classes";
import errorsLesson from "@/content/javascript/errors";
import modulesLesson from "@/content/javascript/modules";
import domLesson from "@/content/javascript/dom";
import eventsLesson from "@/content/javascript/events";
import formsJsLesson from "@/content/javascript/forms-js";
import asyncLesson from "@/content/javascript/async";
import asyncAwaitLesson from "@/content/javascript/async-await";
import typeConversionLesson from "@/content/javascript/type-conversion";
import regularExpressionsLesson from "@/content/javascript/regular-expressions";
import hoistingLesson from "@/content/javascript/hoisting";
import localStorageLesson from "@/content/javascript/local-storage";
import debuggingLesson from "@/content/javascript/debugging";
import generatorsLesson from "@/content/javascript/generators";

// The JavaScript course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "javascript",
  name: "JavaScript",
  tagline: "Make web pages do things",
  description: "From first variables to functions, data, the DOM and async code.",
  sections: [
    {
      title: "Basics",
      lessons: [introductionLesson, variablesLesson, dataTypesLesson, typeConversionLesson, operatorsLesson, conditionsLesson, loopsLesson, functionsLesson],
    },
    {
      title: "Working with data",
      lessons: [stringsLesson, numbersMathLesson, arraysLesson, arrayMethodsLesson, objectsLesson, destructuringLesson, jsonLesson, datesLesson, mapsSetsLesson, regularExpressionsLesson],
    },
    {
      title: "Going deeper",
      lessons: [scopeLesson, hoistingLesson, closuresLesson, thisLesson, classesLesson, generatorsLesson, errorsLesson, debuggingLesson, modulesLesson],
    },
    {
      title: "In the browser",
      lessons: [domLesson, eventsLesson, formsJsLesson, localStorageLesson],
    },
    {
      title: "Async",
      lessons: [asyncLesson, asyncAwaitLesson],
    },
  ],
};

export default course;
