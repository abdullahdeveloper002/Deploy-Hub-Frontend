import introductionLesson from "@/content/html/introduction";
import elementsLesson from "@/content/html/elements";
import attributesLesson from "@/content/html/attributes";
import textLesson from "@/content/html/text";
import formattingLesson from "@/content/html/formatting";
import quotationsLesson from "@/content/html/quotations";
import commentsLesson from "@/content/html/comments";
import linksAndImagesLesson from "@/content/html/links-and-images";
import filePathsLesson from "@/content/html/file-paths";
import audioVideoLesson from "@/content/html/audio-video";
import listsLesson from "@/content/html/lists";
import tablesLesson from "@/content/html/tables";
import blockInlineLesson from "@/content/html/block-inline";
import classesIdsLesson from "@/content/html/classes-ids";
import semanticLesson from "@/content/html/semantic";
import pageLayoutLesson from "@/content/html/page-layout";
import iframesLesson from "@/content/html/iframes";
import headLesson from "@/content/html/head";
import faviconLesson from "@/content/html/favicon";
import stylesLesson from "@/content/html/styles";
import colorsLesson from "@/content/html/colors";
import entitiesLesson from "@/content/html/entities";
import viewportLesson from "@/content/html/viewport";
import formsLesson from "@/content/html/forms";
import inputTypesLesson from "@/content/html/input-types";
import formValidationLesson from "@/content/html/form-validation";
import accessibilityLesson from "@/content/html/accessibility";
import svgLesson from "@/content/html/svg";
import canvasLesson from "@/content/html/canvas";
import webStorageLesson from "@/content/html/web-storage";
import dragAndDropLesson from "@/content/html/drag-and-drop";

// The HTML course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "html",
  name: "HTML",
  tagline: "The structure of every web page",
  description: "Learn every part of an HTML page: text, links, media, structure and forms.",
  sections: [
    {
      title: "Basics",
      lessons: [introductionLesson, elementsLesson, attributesLesson, textLesson, formattingLesson, quotationsLesson, commentsLesson],
    },
    {
      title: "Links and media",
      lessons: [linksAndImagesLesson, filePathsLesson, audioVideoLesson],
    },
    {
      title: "Structure",
      lessons: [listsLesson, tablesLesson, blockInlineLesson, classesIdsLesson, semanticLesson, pageLayoutLesson, iframesLesson],
    },
    {
      title: "Page setup",
      lessons: [headLesson, faviconLesson, stylesLesson, colorsLesson, entitiesLesson, viewportLesson],
    },
    {
      title: "Forms",
      lessons: [formsLesson, inputTypesLesson, formValidationLesson],
    },
    {
      title: "Graphics",
      lessons: [svgLesson, canvasLesson],
    },
    {
      title: "Browser features",
      lessons: [webStorageLesson, dragAndDropLesson],
    },
    {
      title: "Good practice",
      lessons: [accessibilityLesson],
    },
  ],
};

export default course;
