const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

const breakdownRules = [
  {
    keywords: /write|draft|email|message|report|proposal|article|blog/,
    createSteps: (task) => [
      `Clarify the audience and main point for "${task}".`,
      'Draft the key sections or talking points.',
      'Review the draft and prepare it to send or share.',
    ],
  },
  {
    keywords: /plan|trip|travel|vacation|event|party|wedding/,
    createSteps: (task) => [
      `Set the goal, dates, and budget for "${task}".`,
      'Compare the main options and choose what fits best.',
      'Confirm the details and put the plan on your calendar.',
    ],
  },
  {
    keywords: /clean|tidy|organize|declutter/,
    createSteps: (task) => [
      `Choose the area or items to focus on for "${task}".`,
      'Gather supplies and sort items into keep, move, and remove.',
      'Clean the space and return the kept items to their places.',
    ],
  },
  {
    keywords: /buy|shop|purchase|order|groceries/,
    createSteps: (task) => [
      `Make a specific list of what you need for "${task}".`,
      'Compare options, prices, and availability.',
      'Place the order or pick up the items and check them off.',
    ],
  },
  {
    keywords: /study|learn|read|prepare|exam|practice/,
    createSteps: (task) => [
      `Identify the topics and materials needed for "${task}".`,
      'Set a short study session for the most important topic.',
      'Test your understanding with practice questions or a summary.',
    ],
  },
  {
    keywords: /build|create|make|develop|launch|project|website|app/,
    createSteps: (task) => [
      `Write down the requirements and define a first milestone for "${task}".`,
      'Gather the tools, materials, or information needed to start.',
      'Complete a first version and check it against the requirements.',
    ],
  },
]

export async function breakDownTask(taskText) {
  await wait(400)

  const normalizedTask = taskText.trim()
  const matchingRule = breakdownRules.find(({ keywords }) =>
    keywords.test(normalizedTask.toLowerCase()),
  )

  if (matchingRule) return matchingRule.createSteps(normalizedTask)

  return [
    `Define what done looks like for "${normalizedTask}".`,
    'Gather the information or materials needed to get started.',
    'Complete the first step, then review what remains.',
  ]
}

// A live implementation can replace this mock with a fetch('/api/breakdown', ...) call;
// keep provider credentials on the server rather than exposing API keys in the client.
