// These scenarios are original examples. Published accounts stay in library.ts.
export const cases: Record<string, { scene: string; clues: [string, string, string]; check: string }> = {
  kit: {
    scene:
      'The hiring manager has ten minutes for a weekly review. Which part of the funnel needs attention first?',
    clues: [
      'The panel stage takes nine days. Booking the interview accounts for seven. The pass-through rate is steady.',
      'Referrals produced two hires from ten applications. The job board produced four from eighty. Neither source explains the wait to get on a panel.',
      'Two interviewers handle every panel, and one is away next week. Check availability with a trained backup before increasing applicant volume.',
    ],
    check: 'Pilot an extra panel slot. Compare booking time and the evidence in the next round of feedback.',
  },
  seon: {
    scene:
      'A candidate says, “We turned the launch around in a week.” The interviewer moves to the next question. What did the panel miss?',
    clues: [
      'The rubric asks for an example of personal ownership. The answer describes a team outcome.',
      'Try asking, “What part of the turnaround did you own?” This gives the person room to describe their contribution.',
      'Later in the interview, the person explains that they owned the rollback plan. Include that passage before giving the interviewer feedback.',
    ],
    check: 'Coach the timing of the follow-up. The full conversation already contains evidence of ownership.',
  },
  accurx: {
    scene:
      'Two interviewers on a values panel passed 14 of 20 and 8 of 20 interviews. What would you check before changing the rubric?',
    clues: [
      'Both groups used the same rubric and interview stage. The gap is 30 percentage points.',
      'One interviewer handled most of the senior roles. Compare like-for-like assignments before interpreting the gap.',
      'Give both panelists the same practice answer and ask each to underline the words that support their assessment.',
    ],
    check:
      'Agree on one example of adequate evidence. Revisit the gap after the next comparable set of interviews.',
  },
  attio: {
    scene:
      'A recruiter hears about a leadership change at a company the sourcing team follows. Is it time to reach out?',
    clues: [
      'An internal note mentions a possible change. Keep it out of outreach while you look for a public announcement.',
      'The company confirms the appointment. Record the announcement date and link, and flag it for the recruiter responsible for the account.',
      'The person the team hoped to contact asked for a pause until next quarter. Keep that preference in place.',
    ],
    check: 'Set a reminder for the agreed date. Check role relevance again before writing.',
  },
  camunda: {
    scene: 'A sales hire waited twelve days between the panel and the final decision. Where did the time go?',
    clues: [
      'The panel completed feedback in two days. Another ten days passed before a decision appeared.',
      'The calendars showed open slots and no more interviews were booked. A late request to reconsider the role level had stopped the decision.',
      'The hiring manager and the final approver had different expectations for the role. Bring both into intake and agree on scope.',
    ],
    check:
      'For the next role, record who can change the hiring criteria and track the time from completed feedback to a decision.',
  },
  monday: {
    scene:
      'A shared interview plan works at headquarters. A team in a new region needs an extra approval. Who handles each part of the rollout?',
    clues: [
      'A small pilot group maps the common handoff and tests whether a manager can approve a sample role unaided.',
      'Local design partners try the same handoff. They identify which roles need the extra approval and who can provide it.',
      'A local champion demonstrates both paths and records questions that still require central help.',
    ],
    check: 'Before expanding, ask another manager to complete the exception path without help.',
  },
  urgency: {
    scene:
      'A hiring manager wants to know whether waiting for feedback is costing the team candidates. What can you establish?',
    clues: [
      'For the same role and stage, the median wait rose from three days to six.',
      'Four scorecards were late and two people withdrew. Only one withdrawal happened after a deadline passed. Timing alone cannot establish the reason.',
      'Reserve a short debrief after the panel and assign a backup reviewer. Review the same stage next week.',
    ],
    check:
      'Track deadlines and withdrawal reasons separately. Check whether the wait falls after the debrief change.',
  },
}
