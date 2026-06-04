export interface EmailResponse {
  subject: string;
  body: string;
}

export type SlackResponse = string;

export interface Responses {
  slack: SlackResponse[];
  email: EmailResponse[];
}

export interface Situation {
  id: string;
  label: string;
  emoji: string;
  description: string;
  proTip: string;
  guidance: string;
  responses: {
    polite: Responses;
    balanced: Responses;
    firm: Responses;
  };
}

export const SITUATIONS: Situation[] = [
  {
    id: "salary-not-credited",
    label: "Salary not credited",
    emoji: "💰",
    description: "Politely ask about your missing credit.",
    proTip: "Verify your bank details first and attach a payslip if possible to expedite the check.",
    guidance: "Reply now, but keep the initial request inquiry-focused rather than accusatory.",
    responses: {
      polite: {
        slack: [
          "Hi [Name], hope you're having a good week. I noticed my salary for this month hasn't been credited yet. Could you check if there's any update? Thanks so much! 🙏",
          "Hey [Name]! Just a quick query—I didn't see the monthly payroll hit my account yet. Let me know if you need anything from my end to check on it. 😊"
        ],
        email: [
          {
            subject: "Inquiry Regarding Monthly Salary Credit",
            body: "Hi [Name],\n\nHope you are doing well. I am writing to check on the status of this month's salary credit, as I haven't received it in my account yet. Could you please verify if payroll has been processed or if there is any action required from my side?\n\nThank you for your assistance.\n\nBest regards,\n[Your Name]"
          },
          {
            subject: "Salary Payment Status Inquiry",
            body: "Dear [Name],\n\nI hope this email finds you well. I wanted to gently follow up on this month's salary credit, as it hasn't reflected in my account yet. Could you let me know if there's any delay or a specific timeline I should look out for?\n\nThank you,\n[Your Name]"
          }
        ]
      },
      balanced: {
        slack: [
          "Hi [Name], my salary for this month hasn't been credited yet. Please let me know if there's an issue or when I can expect the transfer. Thanks.",
          "Hey [Name], just checking in on the payroll. I haven't received this month's salary yet. Could you please look into this when you have a moment?"
        ],
        email: [
          {
            subject: "Pending Salary Payment - [Your Name]",
            body: "Hi [Name],\n\nI am writing to bring to your attention that my salary for this month has not yet been credited to my account. Could you please look into this and let me know when the transaction is expected to complete?\n\nThank you for your prompt attention to this matter.\n\nRegards,\n[Your Name]"
          },
          {
            subject: "Follow-up: Monthly Payroll Receipt Inquiry",
            body: "Dear [Name],\n\nI noticed that my salary transfer for this month hasn't cleared in my account yet. Could you please verify the status of the transfer and confirm if there are any issues on the bank's end?\n\nBest,\n[Your Name]"
          }
        ]
      },
      firm: {
        slack: [
          "Hi [Name]. I haven't received my salary for this month yet. Please confirm the status immediately as I have upcoming bills to settle.",
          "Hey [Name], the monthly payroll hasn't reached my account. Please provide an update on when this will be resolved today."
        ],
        email: [
          {
            subject: "URGENT: Missing Salary Payment",
            body: "Hi [Name],\n\nI am writing to report that my salary for the current month has not been credited. As this payment is now overdue, I request you to investigate this immediately and confirm when the funds will be transferred to my account.\n\nI look forward to your urgent response.\n\nSincerely,\n[Your Name]"
          },
          {
            subject: "Immediate Action Required: Outstanding Salary Payment",
            body: "Dear [Name],\n\nMy monthly salary has not yet been deposited into my account. Please check the transaction status on your end and let me know by the end of today when the transfer will be completed, as this is causing immediate financial planning issues.\n\nThank you,\n[Your Name]"
          }
        ]
      }
    }
  },
  {
    id: "deadline-extension",
    label: "Deadline extension",
    emoji: "⏰",
    description: "Need more time without sounding lazy.",
    proTip: "Propose a new realistic date and brief progress report to show you are working on it.",
    guidance: "Wait another day if the deadline is next week, but ask immediately if it is within 48 hours.",
    responses: {
      polite: {
        slack: [
          "Hi [Name]! We are making good progress on [Project], but to ensure the quality is top-notch, would it be possible to extend the deadline to [New Date]? Let me know your thoughts! 🙏",
          "Hey [Name], quick heads-up on [Project]. We need a bit more buffer to polish the deliverables. Could we adjust the target date to [New Date] if that works for you? 😊"
        ],
        email: [
          {
            subject: "Request for Deadline Extension: [Project Name]",
            body: "Hi [Name],\n\nI hope you are having a productive week. I am writing to request a brief extension for the delivery of [Project Name].\n\nWhile the core components are on track, I would appreciate an additional [Number] days, moving our target completion to [New Date]. This extra time will allow me to thoroughly review and refine the quality of the final output.\n\nPlease let me know if this adjustment is acceptable or if we should discuss this further.\n\nThank you for your understanding,\n[Your Name]"
          },
          {
            subject: "Proposed timeline update: [Project Name]",
            body: "Dear [Name],\n\nI wanted to share a quick update on our progress with [Project Name]. To deliver the high-quality results we discussed, I believe we need a few extra days for testing and refinement.\n\nWould it be possible to shift the submission date to [New Date]? Please let me know if this works for you.\n\nBest regards,\n[Your Name]"
          }
        ]
      },
      balanced: {
        slack: [
          "Hi [Name]. To cover all edge cases for [Project], I'd like to adjust the deadline to [New Date]. Does that timeline work on your end?",
          "Hey [Name], quick update. I need until [New Date] to complete the remaining tasks for [Project] properly. Let me know if that's okay."
        ],
        email: [
          {
            subject: "Timeline Adjustment Request: [Project Name]",
            body: "Hi [Name],\n\nRegarding the [Project Name] deadline of [Current Date], I am requesting an extension to [New Date].\n\nDue to [Reason, e.g., unexpected scope adjustments/delayed assets], we require this additional time to complete all deliverables to the required standard. Please let me know if this new date aligns with your planning.\n\nThanks,\n[Your Name]"
          },
          {
            subject: "Status Update & Timeline Revision: [Project Name]",
            body: "Dear [Name],\n\nHere is a quick status update on [Project Name]. The draft is mostly complete, but to finish the remaining tasks effectively, we need to push the deadline to [New Date].\n\nLet me know if this is acceptable or if you'd like to jump on a quick sync.\n\nRegards,\n[Your Name]"
          }
        ]
      },
      firm: {
        slack: [
          "Hi [Name], due to current blockages, the deadline for [Project] needs to be moved to [New Date] to ensure the work is completed correctly.",
          "Hey [Name], I will not be able to deliver [Project] by [Current Date] due to [Blocker]. I will have this completed and sent over by [New Date]."
        ],
        email: [
          {
            subject: "Schedule Update: [Project Name] Delivery Date",
            body: "Hi [Name],\n\nThis is to notify you that the current deadline of [Current Date] for [Project Name] is no longer feasible due to [Blocker/Reason].\n\nWe are resetting the delivery target to [New Date] in order to meet the project requirements. I will keep you updated on our progress toward this new date.\n\nSincerely,\n[Your Name]"
          },
          {
            subject: "Notice of Project Timeline Shift: [Project Name]",
            body: "Dear [Name],\n\nDue to delays in receiving the necessary inputs/blockers on [Task], the submission date for [Project Name] is revised to [New Date]. This is the earliest possible date we can deliver the finalized work.\n\nBest,\n[Your Name]"
          }
        ]
      }
    }
  },
  {
    id: "leave-request",
    label: "Leave request",
    emoji: "🏝️",
    description: "Request time off during a busy week.",
    proTip: "Specify your coverage plan and how you will hand over urgent tasks to reassure the team.",
    guidance: "Reply now. Giving early notice is always recommended, even if the schedule is tight.",
    responses: {
      polite: {
        slack: [
          "Hi [Name]! I'd like to request leave from [Start Date] to [End Date]. I'll make sure all my current tasks are wrapped up or handed over before I go. Let me know if that's okay! 😊",
          "Hey [Name], hope you're doing well. I am planning to take time off on [Date]. [Name] has kindly agreed to cover anything urgent. Let me know if this is fine. Thanks! 🙏"
        ],
        email: [
          {
            subject: "Leave Request: [Your Name] — [Start Date] to [End Date]",
            body: "Hi [Name],\n\nI hope you are doing well. I would like to request annual leave starting from [Start Date] and returning on [End Date].\n\nBefore my departure, I will ensure that all my pending tasks are completed and that [Colleague's Name] is briefed to handle any urgent queries that may arise during my absence. I will also have limited access to my emails if anything critical comes up.\n\nThank you for considering my request.\n\nWarm regards,\n[Your Name]"
          },
          {
            subject: "Time Off Request: [Dates]",
            body: "Dear [Name],\n\nI am writing to formally request time off from [Start Date] to [End Date]. I have coordinated with the team, and [Colleague's Name] has agreed to cover my active projects while I am away.\n\nLet me know if this request works with the team schedule.\n\nBest,\n[Your Name]"
          }
        ]
      },
      balanced: {
        slack: [
          "Hi [Name], I would like to take leave from [Start Date] to [End Date]. I've organized cover with [Name] and will ensure a smooth handover. Let me know if this works.",
          "Hey [Name], applying for leave from [Start Date] to [End Date]. All my projects are on track and coverage is set up. Let me know if you approve."
        ],
        email: [
          {
            subject: "Out of Office Request: [Dates]",
            body: "Hi [Name],\n\nI am writing to request time off from [Start Date] to [End Date].\n\nI have created a coverage plan with [Colleague's Name] to manage any urgent items while I am out. I will also ensure all milestones due before my leave are met.\n\nPlease let me know if this fits into the project schedule.\n\nRegards,\n[Your Name]"
          },
          {
            subject: "Leave Application: [Start Date] - [End Date]",
            body: "Dear [Name],\n\nI would like to request leave for the dates [Start Date] through [End Date]. I have updated our shared tracker and briefed the team on my status. [Colleague's Name] will be my backup.\n\nThank you,\n[Your Name]"
          }
        ]
      },
      firm: {
        slack: [
          "Hi [Name], I will be taking leave from [Start Date] to [End Date]. I've set up coverage with [Name] and will wrap up all pending work before I go.",
          "Hey [Name], notifying you that I need to take leave from [Start Date] to [End Date]. [Name] will handle urgent queries while I am offline."
        ],
        email: [
          {
            subject: "Notification of Leave: [Your Name] — [Dates]",
            body: "Hi [Name],\n\nI am writing to inform you that I will be taking leave from [Start Date] to [End Date].\n\nI have finalized my handover document and arranged for [Colleague's Name] to cover my primary responsibilities during this period. I will be fully offline and will address any outstanding items upon my return.\n\nSincerely,\n[Your Name]"
          },
          {
            subject: "Planned Absence: [Dates]",
            body: "Dear [Name],\n\nThis is to notify you that I will be away on planned leave from [Start Date] to [End Date]. All ongoing projects are delegated, and [Colleague's Name] will handle any escalations in my absence.\n\nBest,\n[Your Name]"
          }
        ]
      }
    }
  },
  {
    id: "follow-up",
    label: "Follow-up",
    emoji: "📩",
    description: "Follow up on your pending requests.",
    proTip: "Keep the follow-up short and provide a single clear call-to-action so it's easy to answer.",
    guidance: "Reply now if it's been more than 48 hours since your last message.",
    responses: {
      polite: {
        slack: [
          "Hi [Name], hope you're having a great day! Just wanted to check if you had a chance to look at [Topic] when you get a moment. No rush! Thanks. 😊",
          "Hey [Name]! Just bringing this back to the top of your inbox. Let me know if you need any extra details on [Topic] when you're free. 🙏"
        ],
        email: [
          {
            subject: "Gently following up: [Topic Name]",
            body: "Hi [Name],\n\nI hope you are doing well. I am just following up on the email I sent earlier regarding [Topic Name].\n\nI understand you are busy, so I wanted to see if you have any feedback or if you need any additional information from my side to help move this forward.\n\nThank you for your time!\n\nBest regards,\n[Your Name]"
          },
          {
            subject: "Quick follow-up: [Topic Name]",
            body: "Dear [Name],\n\nHope your week is going well. Just checking in on [Topic Name] to see if there are any updates or next steps from your end.\n\nWhenever you have a few minutes, let me know your thoughts.\n\nBest,\n[Your Name]"
          }
        ]
      },
      balanced: {
        slack: [
          "Hi [Name], checking in on [Topic]. Do you have any updates on this yet? Thanks!",
          "Hey [Name], quick follow-up on [Topic]. Let me know if you've had a chance to review it."
        ],
        email: [
          {
            subject: "Follow-up: [Topic Name]",
            body: "Hi [Name],\n\nI am following up on the proposal for [Topic Name] that I shared on [Date].\n\nPlease let me know if you have had a moment to review it, or when we can expect to align on the next steps.\n\nThanks,\n[Your Name]"
          },
          {
            subject: "Update request: [Topic Name]",
            body: "Dear [Name],\n\nJust checking in to see if you've had a chance to review the files regarding [Topic Name] that I sent over last week. Let me know when you have a moment to share your feedback.\n\nRegards,\n[Your Name]"
          }
        ]
      },
      firm: {
        slack: [
          "Hi [Name]. I need your input on [Topic] to move forward with the next phase. Please review and let me know today.",
          "Hey [Name], following up on [Topic]. We are currently blocked without your sign-off. Please let me know your decision."
        ],
        email: [
          {
            subject: "ACTION REQUIRED: Follow-up on [Topic Name]",
            body: "Hi [Name],\n\nI am writing to request your urgent review of [Topic Name]. We are currently at a standstill on the project timeline while waiting for your feedback.\n\nPlease let me know your decision or feedback by [Time/Date] so that we do not cause further project delays.\n\nSincerely,\n[Your Name]"
          },
          {
            subject: "Urgent check-in: [Topic Name] approval",
            body: "Dear [Name],\n\nWe need your immediate approval on [Topic Name] to meet our upcoming launch target. Please let me know by the end of today if this is approved or if changes are required.\n\nThank you,\n[Your Name]"
          }
        ]
      }
    }
  },
  {
    id: "escalation",
    label: "Escalation",
    emoji: "📢",
    description: "Moving it up the chain correctly.",
    proTip: "Keep it objective. Stick strictly to facts, dates, and project impact, avoiding personal opinions.",
    guidance: "Reply now, but double-check that you've attempted direct resolution first.",
    responses: {
      polite: {
        slack: [
          "Hi [Name]. I've tried syncing with [Person/Team] on [Topic], but haven't been able to make headway. Could you help guide us on how to proceed? Thanks! 🙏",
          "Hey [Name]! We are hitting a bit of a roadblock with [Topic] despite trying to align. Would love your input on how to unblock this. 😊"
        ],
        email: [
          {
            subject: "Guidance requested on [Project Name] blocker",
            body: "Hi [Name],\n\nI hope you are well. I am reaching out to request your guidance on a persistent blocker we are facing with [Project Name].\n\nWe have attempted to resolve [Issue] directly with [Person/Team Name] on multiple occasions (most recently on [Date]), but we have not been able to reach an agreement or receive the required deliverables. This is beginning to impact our timeline.\n\nWould you be available for a brief sync today to help us determine the best path forward?\n\nBest regards,\n[Your Name]"
          },
          {
            subject: "Roadblock review: [Project Name]",
            body: "Dear [Name],\n\nI wanted to flag an issue on [Project Name] that requires your oversight. We are currently unable to proceed with [Task] due to outstanding dependencies from [Team/Person].\n\nWe have reached out to them but have not received a timeline. I would appreciate your intervention to help us align on priorities.\n\nThank you,\n[Your Name]"
          }
        ]
      },
      balanced: {
        slack: [
          "Hi [Name], bringing this to your attention: [Issue] is currently blocking us, and direct follow-ups haven't worked. Let me know how we should address this.",
          "Hey [Name], we have run into a blocker with [Topic]. Direct attempts to resolve it with the team have stalled. Please advice on next steps."
        ],
        email: [
          {
            subject: "Escalation: Blocked tasks on [Project Name]",
            body: "Hi [Name],\n\nI am writing to escalate an ongoing blocker regarding [Project Name].\n\nDespite multiple follow-ups, we have not received the necessary [Files/Approvals] from [Team Name], which was due on [Original Date]. As a result, the next phase of the project is now delayed. I would appreciate your support in getting this resolved.\n\nRegards,\n[Your Name]"
          },
          {
            subject: "Project blocker escalation: [Project Name]",
            body: "Dear [Name],\n\nThis is to bring to your attention that [Issue] remains unresolved after several direct coordination attempts with [Person Name]. This blocker is affecting our team's velocity. Could you please help us mediate or redefine the task ownership?\n\nThanks,\n[Your Name]"
          }
        ]
      },
      firm: {
        slack: [
          "Hi [Name]. We are now [Number] days behind schedule on [Project] because [Team] has not delivered [Deliverable]. I need your immediate intervention to resolve this.",
          "Hey [Name], flagging a critical blocker. [Issue] is halting our progress. Please align with [Person] today to unblock my team."
        ],
        email: [
          {
            subject: "CRITICAL BLOCKER: Escalation on [Project Name]",
            body: "Hi [Name],\n\nThis is a formal escalation regarding the status of [Project Name].\n\nOur team is currently blocked due to a lack of response/delivery from [Team Name] regarding [Deliverable]. We have followed up on [Date 1] and [Date 2] without success. This delay will push our final delivery date back by [Number] days unless resolved today.\n\nI request your immediate intervention to expedite this delivery.\n\nSincerely,\n[Your Name]"
          },
          {
            subject: "Critical schedule risk: [Project Name]",
            body: "Dear [Name],\n\nI must bring a critical project risk to your attention. [Project Name] deliverables are currently stalled due to [Issue]. Direct escalation to [Person Name] has yielded no response.\n\nPlease intervene to secure the necessary resources by the end of the day, as we are at risk of missing our contractual milestone.\n\nBest,\n[Your Name]"
          }
        ]
      }
    }
  },
  {
    id: "manager-conflict",
    label: "Manager conflict",
    emoji: "😤",
    description: "Manager blaming or disagreement.",
    proTip: "Acknowledge their perspective first, then present your evidence clearly using 'I' statements instead of defensive 'you' statements.",
    guidance: "Wait another day. Sleep on it to ensure emotion doesn't leak into your communication.",
    responses: {
      polite: {
        slack: [
          "Hi [Name], I'd love to set aside some time for a quick chat to align on [Topic] and make sure we're on the same page. Let me know when you're free! 🙏",
          "Hey [Name], thanks for the feedback on [Topic]. I want to make sure I fully understand your perspective. Do you have 10 mins today to discuss? 😊"
        ],
        email: [
          {
            subject: "Discussion request: Aligning on [Topic Name]",
            body: "Hi [Name],\n\nThank you for sharing your feedback regarding [Topic/Incident Name].\n\nI want to ensure we are aligned and working towards the same goals. I would appreciate the opportunity to sit down with you to discuss your perspective and talk through the details of [Topic/Incident]. This will help me adjust my approach going forward.\n\nPlease let me know if you have some time available in your calendar this week.\n\nBest regards,\n[Your Name]"
          },
          {
            subject: "Feedback review: [Topic Name]",
            body: "Dear [Name],\n\nI received your comments on [Topic Name]. I'd appreciate the chance to chat briefly to clarify a few points and share my context, ensuring we are fully aligned on the next steps.\n\nLet me know when you might have 15 minutes to chat.\n\nBest,\n[Your Name]"
          }
        ]
      },
      balanced: {
        slack: [
          "Hi [Name], I hear your concerns about [Topic]. I have some additional context that I'd like to share so we can find the best solution. Let's sync.",
          "Hey [Name], regarding [Topic], I think there's a misunderstanding. I'd like to review the timeline/data together to clarify."
        ],
        email: [
          {
            subject: "Clarification: [Topic Name] feedback",
            body: "Hi [Name],\n\nI am writing in response to our conversation/email regarding [Topic Name].\n\nWhile I understand your concerns, I believe there is additional context that should be considered. I have compiled the details of [Context/Actions taken] which outline the situation from my perspective. Let's schedule a brief sync to review this and agree on a resolution.\n\nRegards,\n[Your Name]"
          },
          {
            subject: "Follow-up: Aligning on [Topic Name]",
            body: "Dear [Name],\n\nI want to address the disagreement regarding [Topic Name]. I think it would be beneficial to have a structured discussion about the project requirements and expectations so we can resolve any friction and move forward productively.\n\nThank you,\n[Your Name]"
          }
        ]
      },
      firm: {
        slack: [
          "Hi [Name]. I disagree with the assessment of [Topic] and would like to schedule a meeting today to present the facts and clear this up.",
          "Hey [Name], I cannot accept responsibility for [Issue] as [Reason/Blocker]. Let's sync to review the audit trail and correct the record."
        ],
        email: [
          {
            subject: "RE: Performance/Project Feedback - [Topic Name]",
            body: "Hi [Name],\n\nI am writing to formally address your feedback regarding [Topic/Incident Name].\n\nI must respectfully disagree with the assessment that [Assessment/Charge]. The records indicate that [List Facts: e.g., approvals were given on Date / resources were unavailable]. I believe it is critical to correct this understanding to maintain project integrity.\n\nI request a formal meeting to discuss this and review the documentation.\n\nSincerely,\n[Your Name]"
          },
          {
            subject: "Formal response: [Topic Name] alignment",
            body: "Dear [Name],\n\nI am writing to respond to the feedback received on [Topic Name]. To ensure accuracy, I have attached the project logs which detail the timelines and responsibilities. As shown, the delays were outside of my control. I suggest we meet to adjust the project tracking going forward.\n\nRegards,\n[Your Name]"
          }
        ]
      }
    }
  },
  {
    id: "clarification",
    label: "Clarification",
    emoji: "❓",
    description: "When the brief makes zero sense.",
    proTip: "List the specific points of confusion as a numbered list to make it easy for them to read and answer point-by-point.",
    guidance: "Reply now. It is always better to clarify early than to build the wrong thing.",
    responses: {
      polite: {
        slack: [
          "Hi [Name]! I'm reviewing the brief for [Task]. To make sure I build exactly what you need, could I clarify a couple of details? Thanks! 🙏",
          "Hey [Name], excited to start on [Task]! Just had a few quick questions to ensure I'm aligned with your vision. Let me know if you have a minute. 😊"
        ],
        email: [
          {
            subject: "Questions regarding [Project Name] specifications",
            body: "Hi [Name],\n\nI hope you're having a good week. I am currently preparing to start work on [Project Name] and am reviewing the requirements.\n\nTo ensure the output aligns perfectly with your expectations, could you please clarify the following points:\n1. [Question 1]\n2. [Question 2]\n\nThank you in advance for your guidance. I look forward to kicking this off.\n\nWarm regards,\n[Your Name]"
          },
          {
            subject: "Clarification request: [Project Name] details",
            body: "Dear [Name],\n\nI hope you are doing well. I want to double-check a few parameters for [Project Name] before I begin drafting. Could you let me know about [Point of confusion]? This will help me ensure everything is on track.\n\nBest,\n[Your Name]"
          }
        ]
      },
      balanced: {
        slack: [
          "Hi [Name], I'm starting on [Task] but need clarification on a few points: [Briefly list points]. Let me know when you can answer. Thanks!",
          "Hey [Name], before I dive into [Task], could you clarify the scope for [Subtask]? Want to make sure I don't go down the wrong path."
        ],
        email: [
          {
            subject: "Clarification required: [Project Name]",
            body: "Hi [Name],\n\nI am writing to ask for clarification on the requirements for [Project Name].\n\nSpecifically, I need more details on [Topic/Scope]. Knowing this will help us avoid any rework later on. Could you please clarify or share any reference materials?\n\nRegards,\n[Your Name]"
          },
          {
            subject: "Scope questions: [Project Name]",
            body: "Dear [Name],\n\nTo proceed with [Project Name], we require clarification on the deliverables. Could you please provide answers to the questions below at your earliest convenience?\n\n1. [Question 1]\n2. [Question 2]\n\nThanks,\n[Your Name]"
          }
        ]
      },
      firm: {
        slack: [
          "Hi [Name]. The requirements for [Task] are currently unclear. I need answers to [Specific points] before I can begin work.",
          "Hey [Name], I am holding off on [Task] until we clarify [Scope details], as the current brief is too ambiguous to implement."
        ],
        email: [
          {
            subject: "Action Needed: Ambiguous specifications on [Project Name]",
            body: "Hi [Name],\n\nI have reviewed the brief for [Project Name] and found that the scope is not sufficiently defined to begin development.\n\nTo avoid waste of resources and incorrect implementation, I need clear specifications on [Details required] before we start. Please provide these details or schedule a call so we can define them.\n\nSincerely,\n\n[Your Name]"
          },
          {
            subject: "Blocked: Missing requirements for [Project Name]",
            body: "Dear [Name],\n\nOur team is currently blocked from starting [Project Name] due to incomplete specifications. We require details on [Scope] to proceed. Please send these over so we do not miss our kick-off target.\n\nBest,\n[Your Name]"
          }
        ]
      }
    }
  },
  {
    id: "recruiter-follow-up",
    label: "Recruiter follow-up",
    emoji: "🤝",
    description: "Follow up with recruiter after interview.",
    proTip: "Reiterate your enthusiasm for the role and reference a specific positive moment from the conversation.",
    guidance: "Reply now if it's been 5-7 business days since your last interview or interaction.",
    responses: {
      polite: {
        slack: [
          "Hi [Name], hope you're having a good week! Just checking in to see if there's any update on the [Role] position. Really enjoyed our chat! 😊",
          "Hey [Name]! Hope you're doing well. Just wanted to gently follow up on my application status for [Role]. Let me know if you need anything else! 🙏"
        ],
        email: [
          {
            subject: "Follow-up: [Role Name] Application - [Your Name]",
            body: "Hi [Name],\n\nI hope you are doing well.\n\nI wanted to follow up on the status of my application for the [Role Name] position, following our conversation/interview on [Date]. I really enjoyed learning more about the team and the vision for the role.\n\nPlease let me know if there are any updates or if there are any additional materials I can provide to support my application.\n\nThank you again for your time and consideration.\n\nWarm regards,\n[Your Name]"
          },
          {
            subject: "Thank you & Follow-up: [Role Name]",
            body: "Dear [Name],\n\nHope you are having a great week. I'm checking in to see if there is any update regarding the recruitment process for the [Role Name] role.\n\nI remain very interested in the opportunity and look forward to hearing from you.\n\nBest,\n[Your Name]"
          }
        ]
      },
      balanced: {
        slack: [
          "Hi [Name], just checking in on the timeline for the [Role] selection. Let me know if you have any updates.",
          "Hey [Name], following up on the interview feedback for the [Role] position. Hope all is well."
        ],
        email: [
          {
            subject: "Status Update Request: [Role Name]",
            body: "Hi [Name],\n\nI hope this email finds you well. I am checking in to see if there is any update on the next steps for the [Role Name] position.\n\nCould you please let me know if a decision has been made or when I might expect an update on the timeline?\n\nThank you,\n[Your Name]"
          },
          {
            subject: "Follow-up on [Role Name] candidacy",
            body: "Dear [Name],\n\nI wanted to check on the status of my candidacy for [Role Name]. Since our last interview, I've had another offer timeline come up, but I remain highly interested in this opportunity. Let me know the status when you can.\n\nRegards,\n[Your Name]"
          }
        ]
      },
      firm: {
        slack: [
          "Hi [Name], following up on the [Role] application status. Please let me know the current status as I am managing other offers.",
          "Hey [Name], checking in. I need an update on the [Role] hiring timeline today to plan my next steps."
        ],
        email: [
          {
            subject: "Update Required: [Role Name] Application Status",
            body: "Hi [Name],\n\nI am writing to follow up on the status of my application for the [Role Name] position.\n\nAs I am currently in the final stages of other interview processes, I would appreciate an update on my status with your company so that I can make informed decisions. Please let me know if there is an update today.\n\nSincerely,\n[Your Name]"
          },
          {
            subject: "Timeline query: [Role Name] application",
            body: "Dear [Name],\n\nCould you please provide an update on the status of the hiring process for [Role Name]? I need to finalize my schedule for the upcoming weeks and want to know if I should expect next rounds.\n\nBest,\n[Your Name]"
          }
        ]
      }
    }
  }
];
