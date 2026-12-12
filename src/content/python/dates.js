import { ask } from "@/content/ask";

const lesson = {
  id: "dates",
  title: "Dates and times",
  minutes: 8,
  body: [
    { definition: "The `datetime` module gives you objects for dates, times and the gaps between them." },
    "The main ones are `date` for a day, `datetime` for a day with a time, and `timedelta` for a length of time.",

    { heading: "Syntax" },
    { syntax: "from datetime import date, datetime, timedelta\n\nday = date(year, month, day_number)\nday.strftime(pattern)\nday + timedelta(days=number)" },
    {
      table: [
        ["Part", "What it means"],
        ["`date(year, month, day_number)`", "Makes a date. The year comes first"],
        ["`strftime(pattern)`", "Turns a date into text"],
        ["`pattern`", "Codes such as `%Y` that say what to show"],
        ["`timedelta(days=number)`", "A length of time you can add or subtract"],
      ],
    },

    { heading: "When to use dates" },
    {
      list: [
        "To count the days until a deadline.",
        "To work out a due date.",
        "To show a date in a friendly format.",
      ],
    },

    { heading: "Examples" },
    "A date object has parts you can read.",
    {
      code: `from datetime import date

exam = date(2027, 5, 14)
print(exam)
print(exam.year, exam.month, exam.day)
print(exam.strftime("%A, %d %B %Y"))`,
      output: "2027-05-14\n2027 5 14\nFriday, 14 May 2027",
    },
    "Add a `timedelta` to move forward, and subtract two dates to find the gap.",
    {
      code: `from datetime import date, timedelta

borrowed = date(2027, 1, 25)
due = borrowed + timedelta(days=14)
print(due)

gap = date(2027, 3, 1) - borrowed
print(gap.days, "days")`,
      output: "2027-02-08\n35 days",
    },
    "`strptime` does the opposite of `strftime`: it reads text into a date.",
    {
      code: `from datetime import datetime

meeting = datetime.strptime("03/09/2027 14:30", "%d/%m/%Y %H:%M")
print(meeting)
print(meeting.hour)`,
      output: "2027-09-03 14:30:00\n14",
    },
    {
      flow: [
        ["Text", "'03/09/2027 14:30'"],
        ["datetime object", "a real date and time"],
        ["Text again", "'03 Sep 2027, 14:30'"],
      ],
      via: ["strptime(text, format)", "strftime(format)"],
      caption: "`strptime` reads text into a date. `strftime` writes a date as text in the shape you choose.",
    },
    "To get the current moment, use `date.today()` or `datetime.now()`. The result changes every time, so no output is shown.",
    {
      code: `from datetime import date, datetime

print(date.today())
print(datetime.now())`,
    },

    { heading: "Format codes" },
    {
      table: [
        ["Code", "Meaning", "Example"],
        ["`%Y`", "Year with four digits", "`2027`"],
        ["`%m`", "Month as a number", "`05`"],
        ["`%d`", "Day of the month", "`14`"],
        ["`%B`", "Month name", "`May`"],
        ["`%A`", "Day name", "`Friday`"],
        ["`%H`", "Hour, 00 to 23", "`14`"],
        ["`%M`", "Minute", "`30`"],
      ],
    },

    { heading: "Common mistakes" },
    {
      list: [
        "Mixing up `%m` (month) and `%M` (minute).",
        "Making a date that does not exist, such as 30 February. This gives a `ValueError`.",
        "Comparing a date written as text, such as `\"3/1/2027\"`. Turn it into a `date` first.",
        "Mixing up day and month. `03/04` means different days in different countries.",
      ],
    },
    { note: "The format year-month-day, like `2027-05-14`, is clear everywhere. `date.fromisoformat()` reads it back." },
  ],
  code: `from datetime import date, timedelta

start = date(2027, 1, 1)
holiday = date.fromisoformat("2027-04-10")

print("Starts on", start.strftime("%A"))
print("Days to the holiday:", (holiday - start).days)
print("One week later:", start + timedelta(weeks=1))
print(holiday.strftime("%d %B %Y"))`,
  quiz: [
    ask("Which line makes the date 5 June 2027?", ["`date(5, 6, 2027)`", "`date(2027, 6, 5)`", "`date(\"5 June\")`"], 1, "The order is year, month, day."),
    ask("What do you get when you subtract one `date` from another?", ["A `timedelta`", "A new `date`", "A string"], 0, "A `timedelta` is a length of time."),
    ask("Which code shows the minute?", ["`%m`", "`%H`", "`%M`"], 2, "`%m` is the month."),
    ask("What does `strptime` do?", ["Shows a date as text", "Adds days to a date", "Reads text and makes a `datetime`"], 2, "The p stands for parse, which means read."),
  ],
};

export default lesson;
