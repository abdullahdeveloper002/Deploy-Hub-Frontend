import introductionLesson from "@/content/css/introduction";
import addingCssLesson from "@/content/css/adding-css";
import selectorsLesson from "@/content/css/selectors";
import specificityLesson from "@/content/css/specificity";
import colorsAndTextLesson from "@/content/css/colors-and-text";
import unitsLesson from "@/content/css/units";
import boxModelLesson from "@/content/css/box-model";
import bordersShadowsLesson from "@/content/css/borders-shadows";
import backgroundsLesson from "@/content/css/backgrounds";
import sizingLesson from "@/content/css/sizing";
import displayLesson from "@/content/css/display";
import positionLesson from "@/content/css/position";
import flexboxLesson from "@/content/css/flexbox";
import gridLesson from "@/content/css/grid";
import responsiveLesson from "@/content/css/responsive";
import fontsLesson from "@/content/css/fonts";
import pseudoClassesLesson from "@/content/css/pseudo-classes";
import pseudoElementsLesson from "@/content/css/pseudo-elements";
import buttonsFormsLesson from "@/content/css/buttons-forms";
import transitionsLesson from "@/content/css/transitions";
import transformsLesson from "@/content/css/transforms";
import animationsLesson from "@/content/css/animations";
import variablesLesson from "@/content/css/variables";

// The CSS course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "css",
  name: "CSS",
  tagline: "Make pages look good",
  description: "Colours, spacing, text, layout and motion, on screens of every size.",
  sections: [
    {
      title: "Basics",
      lessons: [introductionLesson, addingCssLesson, selectorsLesson, specificityLesson, colorsAndTextLesson, unitsLesson],
    },
    {
      title: "Boxes",
      lessons: [boxModelLesson, bordersShadowsLesson, backgroundsLesson, sizingLesson],
    },
    {
      title: "Layout",
      lessons: [displayLesson, positionLesson, flexboxLesson, gridLesson, responsiveLesson],
    },
    {
      title: "Text and states",
      lessons: [fontsLesson, pseudoClassesLesson, pseudoElementsLesson, buttonsFormsLesson],
    },
    {
      title: "Motion and variables",
      lessons: [transitionsLesson, transformsLesson, animationsLesson, variablesLesson],
    },
  ],
};

export default course;
