// Everything about the subject lives here. index.html never needs to change.
window.STUDY = {
  title: 'Voice study room',
  lang: 'en',              // language of spoken answers: 'en' or 'zh'
  explainIn: 'Chinese',    // adds an "Explain in ..." button; '' hides it

  // Prompts for Claude
  coach: 'You are a friendly but honest tutor coaching one learner on how the web works.',
  about: 'The learner is a beginner who has built one small website.',
  rules: 'Answers are spoken, so ignore misheard words and small grammar slips. Never invent facts about the learner.',

  // Full spoken session with a report at the end; null hides the tab
  mock: {
    tab: 'Mock', sub: 'Oral exam', questions: 8,
    prompt: 'You are an examiner giving a short oral exam on how the web works. Start easy, then ask follow-ups that push on what the learner just said.',
  },

  // id: letters and digits, never change it once answers are saved.
  // date (optional, 'YYYY-MM-DD'): the page opens on the first section dated today or later.
  // questions: [question, hint]
  sections: [
    { id: 'basics', tab: 'Day 1', sub: 'Basics', title: 'Web basics', questions: [
      ['What happens after you type a web address and press Enter?', 'DNS, connection, request, response, rendering.'],
      ['What is the difference between HTTP and HTTPS?', 'Encryption, and proof of who the server is.'],
      ['What does DNS do?', 'Turns names into addresses. Think about caching too.'],
    ] },
    { id: 'speed', tab: 'Day 2', sub: 'Speed', title: 'Making it fast', questions: [
      ['Why does a CDN make a website faster?', 'Distance to the user, and cached copies.'],
      ['When can caching cause a problem?', 'Stale data, and how to refresh it.'],
      ['A page loads slowly. How do you find out why?', 'Measure first, then look at network, server and browser.'],
    ] },
  ],
}
