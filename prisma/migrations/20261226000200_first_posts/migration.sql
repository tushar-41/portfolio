INSERT INTO "Blog" ("slug", "title", "description", "content", "tags") VALUES
(
  'ai-in-2027-from-chat-box-to-coworker',
  'AI in 2027: from chat box to coworker',
  'The interesting question is no longer what AI can write. It is what we can safely let it do.',
  $md$For the last few years, using AI mostly meant typing into a box and reading what came back. I think 2027 is the year that stops being the normal picture. The useful question is shifting from "what can it write?" to "what can I hand over, and how will I know it went well?"

Here is what I expect, and what I am doing about it as a developer.

## Agents become ordinary

An agent is a model that can use tools in a loop: read a file, run a command, look at the result, try again. That loop matters more than any single clever answer, because it lets the model notice its own mistakes.

I expect this to feel less special during 2027. Instead of a separate "AI feature", more products will let you describe an outcome and then watch the steps happen. The best ones will show their work and make it easy to undo.

## Checking becomes the real skill

When producing a draft takes seconds, the slow part is deciding whether the draft is right.

I ran into a small version of this while building [SmartCreate](/projects/smartcreate), where a model drafts blog posts from a title. Calling the model was the easy part. The rest was everything around it:

- What if the reply is empty or far too short?
- What if the service is over its quota?
- What does the writer see while waiting, and when it fails?

None of that is machine learning. It is ordinary engineering, and it decides whether people trust the feature.

> A model that is right most of the time still needs a product designed for the rest of the time.

## Smaller models do more of the work

Not every task needs the largest model. Sorting a message, pulling a date out of text or suggesting a tag can run on something small, fast and cheap, sometimes on the device itself. I expect more apps to mix models: small by default, large only when the problem earns it.

That is also good news for students. You can build something useful without a large budget.

## What I would not hand over

Some things should keep a person in the loop:

1. **Anything hard to undo**, such as payments, deletions and messages sent in your name.
2. **Anything about people**, such as hiring, grading and medical decisions.
3. **Anything you cannot check.** If you could not spot a wrong answer, you are not reviewing it. You are hoping.

## How I am preparing

- Learning the fundamentals properly, because you cannot review what you do not understand.
- Writing down what "correct" means before asking for code, usually as a test.
- Building small tools with models in them, and paying attention to how they fail.

I could be wrong about the pace. Predictions about AI age quickly. But the direction seems clear enough to plan around: less typing, more judgement. That sounds like a better job to me.$md$,
  ARRAY['AI', 'Agents', 'Future']
),
(
  'is-software-still-worth-it-in-2027',
  'Is software still a good career in 2027?',
  'Code is getting cheaper to write. That changes what developers are for, but it does not make them less useful.',
  $md$If you are studying computer science right now, you have probably been asked this, or asked it yourself at 2 a.m.: if AI can write code, is there any point in learning to?

My answer is yes. But the job we are preparing for is not quite the one described in older career advice.

## Code was never the whole job

Take a feature that sounds simple: booking a room for a few nights. When I built [CozySphere](/projects/cozysphere), the form was the quick part. The real work was in the questions behind it:

- Can two people book the same dates?
- If one guest leaves on the 5th, can another arrive on the 5th?
- What stops someone from editing the price before they submit?

An AI tool can write code for any of these. Someone still has to know to ask. That part is software engineering, and it is not going away.

## What is getting harder

It would be dishonest to pretend nothing has changed. Tasks that used to be a beginner's first work, such as simple pages, basic forms and copying a known pattern, are now quick to generate. "I can build a to-do app" says less than it used to.

So the bar for a first job moves. I think it moves towards **showing judgement**: explaining why you built something a certain way, and what you would change.

## Where I see room to grow

- **Full-stack product work.** People who can take an idea from a rough sentence to something deployed and maintained.
- **AI engineering.** Connecting models to real data and tools, measuring quality, and keeping costs sensible.
- **Security.** More code, written faster, means more places for mistakes to hide.
- **Data and infrastructure.** Every AI feature depends on data being clean, available and private.
- **Software for other fields.** Farming, health, law and education still have a lot of problems nobody has solved well.

## What I would focus on in 2027

1. **Fundamentals first.** Data structures, databases, networking, how the web works. These outlast every framework.
2. **Fewer, deeper projects.** One app with real users, error handling and a story beats ten tutorials.
3. **Read more code than you write.** Reviewing is becoming the daily work, so practise it.
4. **Use AI tools openly, then explain the result.** If you cannot explain a line, do not ship it yet.
5. **Write and speak clearly.** Describing a problem well is now part of building the solution.

## So, is it worth it?

If the appeal was typing syntax, 2027 may be disappointing. If the appeal is turning a messy problem into something that works, there has rarely been a better time. One student with a laptop can now build what used to need a small team.

The tools got better. That does not mean fewer things are worth building. It means more of them are within reach.$md$,
  ARRAY['Career', 'Software', 'Students']
)
ON CONFLICT ("slug") DO NOTHING;
