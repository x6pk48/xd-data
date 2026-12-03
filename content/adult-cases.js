/* Adult-only case files. Loaded after the base course content. */
(function (root) {
  'use strict';
  const content = root.XDATA_CONTENT;
  if (!content) throw new Error('xData base content must load before adult case files.');

  const cases = [
    {
      id: 'case-terms', title: 'Terms and conditions', colour: '#68422D',
      ref: 'CF-01', subtitle: 'A rushed sign-up and a buried data clause',
      summary: 'A platform changes its terms. Can a user understand what they agreed to?',
      sources: ['ICO: Privacy notices, transparency and control', 'CMA: Unfair contract terms guidance'],
      articles: [
        ['Read the agreement as a product', 'Terms of service describe the relationship between a provider and its users. Privacy notices explain personal-data use; they are related but not interchangeable. Look for the provider, service, key restrictions, data use, fees, cancellation route, complaint process and the date of the current version. This is a practical reading method, not legal advice.'],
        ['Notice, choice and meaningful consent', 'A link labelled “I agree” does not make every clause fair or every data use lawful. Notices should be accessible, understandable and available before a decision. A choice is meaningful only where the person has a real option and can tell what the choice covers. Some processing relies on a legal basis other than consent.'],
        ['What can change?', 'Check whether the provider can change terms, how it will notify users, when a change takes effect and whether users can leave. A vague right to change anything at any time can create uncertainty. Keep a dated copy of important terms and compare versions rather than relying on a summary or a screenshot without context.'],
        ['Practical review checklist', 'Identify the exact clause, explain its consequence in plain language, check whether another policy changes its meaning, and find the provider’s contact or complaints route. For a real dispute, preserve the relevant version and seek qualified advice. Do not assume one country’s rules apply everywhere.']
      ],
      prompt: 'Which clause would you ask the provider to explain before agreeing, and what plain-language question would you ask?',
      flow: [
        ['Find the clause', 'Search the current terms and privacy notice for the topic.'],
        ['Translate it', 'Write down what the provider may do and what the user can do.'],
        ['Check the consequence', 'Look for fees, sharing, duration, cancellation and changes.'],
        ['Choose a next step', 'Ask for clarification, change a setting, decline, or seek advice.']
      ],
      evidence: [['Updated terms notice', 'Check the date, version and whether notice was actually provided.'], ['“We may share”', 'Find the linked list of recipients and stated purposes.'], ['Delete your account', 'Look for steps, deadlines and any data retained afterwards.']],
      questions: [
        ['mcq', 'Where should you look first to understand how personal data is used?', ['The privacy notice and relevant settings', 'Only the marketing homepage', 'A social-media comment', 'The app icon'], 0, 'The privacy notice and settings should explain data practices and choices.'],
        ['tf', 'A single “I agree” button automatically proves every term is fair and every data use is lawful.', [], false, 'Agreement alone does not establish fairness or the lawful basis for every use.'],
        ['mcq', 'A provider says it can change any term at any time without notice. What is the best first step?', ['Save the clause and ask how changes are communicated and when they apply', 'Assume the clause is harmless', 'Delete the only copy of the terms', 'Share your password with support'], 0, 'Preserve the exact wording and seek clarity about notice and effect.'],
        ['saferisky', 'Case decision: you compare the current terms with a dated copy before deciding whether to continue.', 'safe', 'Comparing versions helps you identify what changed and make an informed choice.'],
        ['mcq', 'Which is a useful case-file note?', ['“The app is bad.”', 'The clause, version date, practical effect and unanswered question', 'A guess about the author', 'A screenshot with no date or source'], 1, 'A precise, dated note makes the issue verifiable.']
      ]
    },
    {
      id: 'case-development', title: 'Development and digital well-being', colour: '#526A4B',
      ref: 'CF-02', subtitle: 'A design pattern and its effect on young people',
      summary: 'Review evidence about design, development and well-being without overstating causation.',
      sources: ['ICO: Age appropriate design code', 'Ofcom: Children and parents media use and attitudes'],
      articles: [
        ['Development is not one-size-fits-all', 'Children and young people differ by age, maturity, disability, culture, support and circumstance. A design that is manageable for one person may be difficult for another. Assess likely users and foreseeable contexts instead of treating “children” or “adults” as a single uniform group.'],
        ['Separate association from cause', 'A study may find that a use pattern and an outcome occur together without proving that one caused the other. Consider study design, sample, duration, self-reporting, alternative explanations and whether findings are replicated. Product teams should describe evidence carefully and avoid turning uncertainty into either alarm or reassurance.'],
        ['Look at the feature, not just screen time', 'Consider the interaction: autoplay, late-night alerts, social comparison, recommender loops, frictionless purchases, or supportive communication. Ask who is exposed, how often, what control they have, and whether the feature interrupts sleep, learning, relationships or emotional regulation. A simple time total cannot explain every effect.'],
        ['Use a proportionate review', 'Combine credible research, user research, incident reports and feedback from affected people. Test changes with suitable safeguards, check for different effects across groups and revisit the assessment when the product changes. Make support and reporting easy to find. This learning material is not a diagnosis or clinical guidance.']
      ],
      prompt: 'What evidence would you need before claiming a feature causes a developmental or well-being outcome?',
      flow: [
        ['Name the outcome', 'Be precise about sleep, attention, mood, learning or another outcome.'],
        ['Check the evidence', 'Record population, method, limits, date and independent corroboration.'],
        ['Map exposure', 'Identify the feature, frequency, controls and foreseeable users.'],
        ['Test a safeguard', 'Trial a proportionate change and measure unintended effects.']
      ],
      evidence: [['Late-night notifications', 'Check default settings, timing, frequency and whether users can pause them.'], ['A well-being claim', 'Check whether the evidence supports causation or only an association.'], ['A new age group', 'Reassess who is likely to use the feature and what support they need.']],
      questions: [
        ['mcq', 'A study finds an association between a feature and poor sleep. What can you conclude?', ['The feature definitely causes poor sleep', 'There is an association; causation needs further evidence', 'The feature has no effect', 'The result applies to every person'], 1, 'Association alone does not establish causation or universal effects.'],
        ['tf', 'A single screen-time number fully describes the effect of digital use on well-being.', [], false, 'Feature, context, timing, user circumstances and outcomes matter too.'],
        ['mcq', 'Which is the strongest first review question?', ['Who uses the feature, how does it work, and what outcome is being assessed?', 'How can we make the headline scarier?', 'Can we ignore users who report problems?', 'Can we assume one age group is uniform?'], 0, 'A grounded review defines users, mechanism and outcome.'],
        ['saferisky', 'Case decision: a team labels a product “harmful to development” based only on one anecdote.', 'risky', 'Anecdotes can prompt investigation but cannot establish a general causal claim.'],
        ['mcq', 'What should happen after a safeguard is introduced?', ['Stop reviewing the product', 'Monitor outcomes and unintended effects, then revise if needed', 'Assume it works for everyone', 'Remove reporting routes'], 1, 'Safeguards need evaluation and iteration.']
      ]
    },
    {
      id: 'case-guidelines', title: 'Guidelines and risk assessment', colour: '#45647C',
      ref: 'CF-03', subtitle: 'A launch checklist misses a foreseeable risk',
      summary: 'Turn broad safety principles into a documented, reviewable product assessment.',
      sources: ['ICO: Data protection impact assessments', 'NCSC: Secure development guidance'],
      articles: [
        ['Guidelines need an owner', 'A useful guideline states who it protects, which product or feature it covers, what action is required, who owns it and how compliance is checked. Translate broad principles into observable controls and assign an accountable reviewer. A policy without an owner, evidence or review date is difficult to rely on.'],
        ['Identify risks before launch', 'Describe the data, users, feature, likely misuse, severity, likelihood and existing safeguards. Include risks from third parties, defaults, accessibility barriers, account recovery and support. A risk assessment is a decision aid: it should record assumptions and uncertainties rather than create a false sense of certainty.'],
        ['Select proportionate safeguards', 'Possible safeguards include data minimisation, safer defaults, access controls, retention limits, clear notices, human review, abuse reporting and staged release. Match each control to a specific risk and name the evidence that would show it is working. Some assessments may require specialist or legal review.'],
        ['Keep the assessment alive', 'Assign review triggers such as a new data source, model, audience, region, incident or material change. Record decisions, residual risk, dissent and follow-up dates. Revisit controls using testing and incident trends. A completed form is not a substitute for actually operating the safeguards.']
      ],
      prompt: 'Which launch risk is easiest to overlook in your case, and who should own its mitigation?',
      flow: [
        ['Scope the feature', 'Document users, data, purpose, vendors and operating context.'],
        ['Describe the harm', 'Record foreseeable misuse, affected people and possible impact.'],
        ['Choose controls', 'Link each safeguard to a risk, owner and test.'],
        ['Set review triggers', 'Name changes or incidents that require reassessment.']
      ],
      evidence: [['No named owner', 'A policy without accountable ownership may not be applied.'], ['New data source', 'Check whether the original purpose and safeguards still fit.'], ['A tested control', 'Record the test method, result, date and follow-up.']],
      questions: [
        ['mcq', 'What makes a guideline operational?', ['A title and a logo', 'A scope, concrete action, owner and verification method', 'A promise to review someday', 'A link that users cannot access'], 1, 'Operational guidance is specific, owned and verifiable.'],
        ['tf', 'A risk assessment should record assumptions and uncertainty.', [], true, 'Making uncertainty visible helps reviewers understand the limits of the decision.'],
        ['mcq', 'A feature adds a new sensitive data source. What should the team do?', ['Reassess purpose, risks and controls before relying on the old assessment', 'Assume nothing changes', 'Delete the incident log', 'Wait for a complaint'], 0, 'A material change can invalidate earlier assumptions.'],
        ['saferisky', 'Case decision: each identified risk has a named owner, a linked safeguard and a test date.', 'safe', 'Ownership and verification connect the assessment to real practice.'],
        ['mcq', 'Which is a good review trigger?', ['A new audience or a significant product change', 'A decorative icon change only', 'A calendar with no review criteria', 'A user completing a tutorial'], 0, 'Changes to users or processing can change the risk profile.']
      ]
    },
    {
      id: 'case-consent', title: 'Consent and data protection', colour: '#6C5877',
      ref: 'CF-04', subtitle: 'A consent banner hides a consequential choice',
      summary: 'Distinguish consent from other legal bases and examine clear user choices.',
      sources: ['ICO: Lawful basis for processing', 'ICO: Consent guidance'],
      articles: [
        ['Start with the purpose', 'For each processing activity, state what data is used, why, by whom, for how long and who receives it. Do not treat “we need data to improve the service” as a complete explanation. Separate purposes that have different consequences so people can understand what happens.'],
        ['Consent is specific and withdrawable', 'Where consent is the chosen legal basis, it must meet the applicable standard: freely given, specific, informed and unambiguous. People should be able to withdraw it as easily as they gave it. Bundling unrelated purposes or making refusal needlessly difficult can undermine a genuine choice.'],
        ['Other legal bases are not consent', 'A service may rely on another lawful basis depending on its context and obligations. The organisation should identify and document the basis for each purpose and explain it transparently. Do not tell users they “consented” when a different basis is being relied on. Seek qualified advice for real processing decisions.'],
        ['Respect rights and minimise data', 'Collect only what is needed, limit access and retention, keep records accurate and provide a workable way to exercise applicable rights. Requests may have legal limits and exceptions; explain decisions rather than promising every request will always be granted. A privacy contact should be discoverable and responsive.']
      ],
      prompt: 'What would make the choice in this case genuinely understandable and easy to reverse?',
      flow: [
        ['Split the purposes', 'List each distinct use instead of bundling unrelated purposes.'],
        ['Identify the basis', 'Record the applicable basis for each activity.'],
        ['Explain the choice', 'Show consequences and an equally clear way to refuse or withdraw.'],
        ['Check operations', 'Verify minimisation, retention, access and rights handling.']
      ],
      evidence: [['One “accept all” button', 'Check whether refusal and purpose-level choices are equally clear.'], ['A withdrawal request', 'Check the withdrawal route and whether it is as easy as opt-in.'], ['A new purpose', 'Revisit the stated purpose, basis and user information.']],
      questions: [
        ['mcq', 'When should an organisation identify the legal basis for processing?', ['For each processing purpose, before relying on it', 'Only after a complaint', 'Once for all future purposes', 'Only when data is sold'], 0, 'The basis should be identified and documented for each purpose.'],
        ['tf', 'If an organisation relies on a legal basis other than consent, it should still explain the processing clearly.', [], true, 'Transparency remains important even when consent is not the basis.'],
        ['mcq', 'If consent is used, what should withdrawal generally be like?', ['Harder than giving consent', 'As easy as giving consent', 'Available only by post', 'Impossible after one month'], 1, 'A person should be able to withdraw consent as easily as they gave it.'],
        ['saferisky', 'Case decision: an app bundles analytics and essential account processing into one mandatory consent choice.', 'risky', 'Unrelated purposes should not be bundled into a misleading or coercive choice.'],
        ['mcq', 'What is the best first step when a user asks to delete data?', ['Check the request, applicable rights and any limits, then respond clearly', 'Promise deletion of every record without checking', 'Ignore the request', 'Ask for the account password in a public forum'], 0, 'Rights handling needs a secure, accurate review and clear response.']
      ]
    },
    {
      id: 'case-fairness', title: 'Algorithmic fairness', colour: '#6B4E82',
      ref: 'CF-05', subtitle: 'A scoring tool disadvantages a group',
      summary: 'Examine how automated decisions can reproduce bias and how to review them.',
      sources: ['ICO: Explaining decisions made with AI', 'Equality and Human Rights Commission: AI and equality resources'],
      articles: [
        ['Define the decision and stakes', 'Record what the system predicts or recommends, who acts on the result, who is affected and what happens when it is wrong. A model score is not a neutral fact. High-impact settings need stronger scrutiny, meaningful oversight and an accessible challenge route.'],
        ['Data can encode historic inequality', 'Training data may reflect unequal access, past decisions, missing groups or measurement errors. A variable that appears neutral can act as a proxy for a protected or sensitive characteristic. Document data provenance, representativeness, exclusions, known limitations and the population where the system is intended to work.'],
        ['Test outcomes across groups', 'Choose metrics that match the decision and harm, inspect error rates and outcomes for relevant groups, and consider intersectional effects where feasible. Small samples create uncertainty; state it rather than treating unstable numbers as proof. Fairness is contextual and there is no single metric that resolves every trade-off.'],
        ['Keep a human route meaningful', 'A reviewer needs enough information, authority, time and competence to question a recommendation. Provide affected people understandable reasons, an opportunity to correct inaccurate inputs and a practical appeal route. Monitor drift, complaints and disparate outcomes after deployment, then change or stop the system if needed.']
      ],
      prompt: 'What evidence would convince you that a human reviewer can meaningfully challenge this system?',
      flow: [
        ['Map the decision', 'Describe the outcome, people affected and consequences of error.'],
        ['Audit the inputs', 'Check data sources, missing groups, proxies and limitations.'],
        ['Compare outcomes', 'Test relevant group-level performance and explain uncertainty.'],
        ['Provide challenge', 'Enable informed human review, correction, appeal and monitoring.']
      ],
      evidence: [['Uneven error rates', 'Check group sizes, confidence, decision thresholds and possible harm.'], ['A “human in the loop” claim', 'Find evidence that reviewers can question and change results.'], ['An appeal', 'Check whether people can understand and challenge the decision.']],
      questions: [
        ['mcq', 'A model has different error rates across groups. What is the best response?', ['Investigate data, uncertainty, impact and possible mitigations', 'Hide the results', 'Assume the model is fair because it is automated', 'Remove the appeal process'], 0, 'Differences require careful analysis and mitigation, not concealment.'],
        ['tf', 'A human reviewer is meaningful even if they cannot understand or override the recommendation.', [], false, 'Oversight needs information, competence and authority to challenge outcomes.'],
        ['mcq', 'Why inspect training-data provenance?', ['To identify missing groups, historical bias and limits on use', 'To make a model sound more confident', 'To avoid testing outcomes', 'To remove all documentation'], 0, 'Data provenance helps reveal coverage and inherited risks.'],
        ['saferisky', 'Case decision: a high-impact score is used with no explanation or way to appeal.', 'risky', 'Affected people need understandable reasons and a practical challenge route.'],
        ['mcq', 'What should a team do when group-level test samples are very small?', ['Report uncertainty and gather suitable evidence before strong conclusions', 'Claim fairness is proven', 'Treat one result as universal', 'Delete the sample-size notes'], 0, 'Small samples make estimates uncertain and should be disclosed.']
      ]
    },
    {
      id: 'case-safety', title: 'Safety policies and content rules', colour: '#754A43',
      ref: 'CF-06', subtitle: 'A harmful post falls between reporting categories',
      summary: 'Review a platform policy, reporting route and proportionate moderation decision.',
      sources: ['Ofcom: Online Safety guidance', 'Platform transparency and complaints guidance'],
      articles: [
        ['Write rules people can apply', 'A content policy should define covered behaviour, examples, exceptions, enforcement options and how users can report concerns. Rules should be accessible and consistent. Avoid vague wording that makes it impossible for users to predict what is allowed or for moderators to explain a decision.'],
        ['Match the response to the risk', 'Consider severity, credibility, reach, urgency, user vulnerability and whether an immediate protective step is needed. Responses may include removal, reach limits, warnings, account action, referral or no action. Preserve relevant context and avoid amplifying harmful material during review.'],
        ['Moderation needs process safeguards', 'Use trained reviewers, escalation criteria, quality review and appropriate support for difficult cases. Automated detection can help prioritise but can miss context or create false positives. Provide a clear explanation, consistent notice and a route to appeal where the service offers one.'],
        ['Measure both misses and mistakes', 'Track response time, repeat reports, reversals, false positives, false negatives and different effects across languages or groups. Protect reporter privacy and limit access to sensitive reports. Use findings to update rules and training, while preserving records needed for legitimate review.']
      ],
      prompt: 'What information should the reviewer request before deciding whether to remove or escalate the post?',
      flow: [
        ['Receive safely', 'Protect reporter information and avoid unnecessary re-sharing.'],
        ['Assess urgency', 'Check severity, credibility, reach and any immediate danger.'],
        ['Apply the rule', 'Use the published policy and document the reason for action.'],
        ['Review the result', 'Offer an available appeal route and analyse moderation quality.']
      ],
      evidence: [['A repeat report', 'Check whether earlier reports were resolved and whether harm continued.'], ['A removed post', 'Record the rule, decision-maker, reason and user notice.'], ['An automated flag', 'Treat it as a signal for review, not an unexplained final decision.']],
      questions: [
        ['mcq', 'What should an actionable content rule include?', ['Definitions, examples, enforcement options and reporting guidance', 'Only a slogan', 'Unpublished exceptions', 'A promise to remove everything'], 0, 'Users and reviewers need clear scope, examples and process.'],
        ['tf', 'An automated moderation flag should always be treated as a final decision.', [], false, 'Automated signals can miss context and should be reviewed proportionately.'],
        ['mcq', 'Which should inform urgency?', ['Severity, credibility, reach and immediate risk', 'The number of staff online only', 'Whether the reporter is popular', 'The colour of the post'], 0, 'Urgency should follow the actual risk and potential harm.'],
        ['saferisky', 'Case decision: a moderator shares a reporter’s identity broadly when only a limited review team needs it.', 'risky', 'Access to sensitive reporting information should be limited to what is needed.'],
        ['mcq', 'What is a useful quality measure?', ['Decision reversals and false positives as well as removal counts', 'Only total posts removed', 'No measure at all', 'How quickly staff close cases without review'], 0, 'Balanced measures reveal mistakes and unintended effects.']
      ]
    },
    {
      id: 'case-age-assurance', title: 'Age assurance and access controls', colour: '#536B7B',
      ref: 'CF-07', subtitle: 'A service collects too much data to check age',
      summary: 'Compare age-assurance options, privacy trade-offs and access alternatives.',
      sources: ['ICO: Age appropriate design code', 'Ofcom: Age assurance guidance'],
      articles: [
        ['Start with necessity and proportionality', 'State what risk requires age assurance, which ages or access conditions matter and what level of confidence is needed. Do not collect identity data by default. Assess whether a less intrusive method can achieve the purpose and how errors affect users.'],
        ['Methods have different trade-offs', 'Methods may include self-declaration, estimation, verified attributes or identity documents. Each can produce false acceptance, false rejection, exclusion, privacy risks or accessibility barriers. Evaluate the assurance level against the actual risk rather than assuming one technique is universally suitable.'],
        ['Minimise what is retained', 'Where possible, return only the minimum age-related result needed instead of retaining identity evidence. Set a clear retention period, access controls and deletion process. Explain the provider, purpose, data flow and any third parties. A third-party check does not remove the service’s responsibility to assess risks.'],
        ['Provide an accessible alternative', 'Design a fallback for people who cannot or do not want to use the main method. Check language, disability access, device limits, cost, documentation gaps and appeal options. Monitor error patterns and complaints, and reassess when the system, audience or law changes.']
      ],
      prompt: 'Which less intrusive alternative could meet the case requirement, and how would you test for exclusion?',
      flow: [
        ['Define the threshold', 'Name the risk, access rule and confidence needed.'],
        ['Compare methods', 'Assess privacy, accuracy, accessibility and exclusion risks.'],
        ['Minimise data', 'Return and retain only what is necessary for the decision.'],
        ['Offer a fallback', 'Provide a usable alternative, review route and ongoing monitoring.']
      ],
      evidence: [['Identity document request', 'Ask whether a less intrusive age signal could suffice.'], ['A failed check', 'Check error handling, appeal and alternative access routes.'], ['A vendor hand-off', 'Map what data the vendor receives, retains and returns.']],
      questions: [
        ['mcq', 'What should come before selecting an age-check method?', ['Define the risk and assurance level needed', 'Collect every user’s identity document', 'Choose the most intrusive option', 'Copy another service without review'], 0, 'The method should be proportionate to a defined need.'],
        ['tf', 'Using a third-party age-check provider removes the service’s need to assess privacy risks.', [], false, 'The service should understand the data flow and assess its own responsibilities.'],
        ['mcq', 'What is a data-minimising outcome?', ['Return a necessary age threshold result without retaining identity evidence where possible', 'Store documents indefinitely', 'Share a full identity profile with every partner', 'Keep no record of the method'], 0, 'Minimise retained identity data while keeping appropriate safeguards.'],
        ['saferisky', 'Case decision: users who fail the main check have no accessible alternative or appeal.', 'risky', 'A fallback and a way to challenge errors reduce exclusion and unfair denial.'],
        ['mcq', 'Which should be monitored after launch?', ['Error patterns, complaints, accessibility and exclusion', 'Only the number of users', 'Nothing after a vendor contract is signed', 'Only successful checks'], 0, 'Success and failure patterns both matter.']
      ]
    },
    {
      id: 'case-evidence', title: 'Digital evidence and the courtroom', colour: '#79513B',
      ref: 'CF-08', subtitle: 'A cropped screenshot is offered as proof',
      summary: 'Practise provenance, context and uncertainty in a fictional courtroom review.',
      sources: ['CPS: Disclosure and digital material guidance', 'NIST: Digital evidence principles'],
      articles: [
        ['Provenance before persuasion', 'Record where an item came from, who collected it, when, how it was transferred and whether the original is preserved. A screenshot can be useful but may omit context or metadata. Do not alter source material; make a working copy and document any processing.'],
        ['Preserve context and integrity', 'Keep relevant surrounding messages, timestamps, account identifiers and collection notes where lawful and appropriate. Use approved processes to preserve originals and record access. A hash can help demonstrate that a file has not changed since a particular point, but it does not prove that the contents are true.'],
        ['Test authenticity and alternatives', 'Ask whether the account or device is correctly attributed, whether clocks or time zones differ, whether content was edited, and whether another explanation fits. AI-generated or manipulated media may require specialist assessment. State what is known, what is inferred and what remains uncertain.'],
        ['A classroom courtroom is not legal advice', 'This case file is a learning simulation, not a real proceeding or a guide to court procedure. Rules vary by jurisdiction and case type. For a real matter, follow applicable preservation requirements and consult qualified legal and forensic professionals. Do not publish private evidence or confront a suspected person.']
      ],
      prompt: 'As counsel in the fictional hearing, what provenance question would you ask before relying on the screenshot?',
      flow: [
        ['Preserve the original', 'Keep source material intact and record collection circumstances.'],
        ['Document handling', 'Record transfers, access, tools and any working-copy changes.'],
        ['Check context', 'Verify attribution, timing, surrounding material and alternative explanations.'],
        ['State limitations', 'Separate direct observations from inferences and unresolved questions.']
      ],
      evidence: [['Cropped screenshot', 'Ask who captured it, when, where the full conversation is and what is missing.'], ['A file hash', 'It can help show integrity after hashing, not truth or authorship.'], ['A changed timestamp', 'Check time zone, device clock, export method and corroborating records.']],
      questions: [
        ['mcq', 'What does a cryptographic hash help establish?', ['That a file matches a recorded value after hashing', 'That every statement in the file is true', 'Who authored the content by itself', 'That no context was omitted'], 0, 'A hash can help detect changes after the hash was generated; it does not establish truth or authorship.'],
        ['tf', 'A screenshot by itself always proves who sent a message and what happened around it.', [], false, 'Attribution and missing context need independent review.'],
        ['mcq', 'What should a reviewer do with a cropped message?', ['Seek provenance and relevant surrounding context', 'Assume the crop tells the whole story', 'Edit the source to make it clearer', 'Post it publicly'], 0, 'Provenance and context help assess what the screenshot can support.'],
        ['saferisky', 'Case decision: you preserve the original, record collection steps and label your interpretation as an inference.', 'safe', 'Preservation and clear separation of fact from inference support responsible review.'],
        ['mcq', 'What is this courtroom exercise?', ['A fictional learning simulation, not legal advice', 'A real court ruling', 'A guarantee of admissibility', 'A substitute for forensic expertise'], 0, 'The exercise is educational and cannot determine real legal outcomes.']
      ]
    },
    {
      id: 'case-accountability', title: 'AI accountability and transparency', colour: '#4C6376',
      ref: 'CF-09', subtitle: 'An automated decision has no named owner',
      summary: 'Trace an AI system from purpose and disclosure through human oversight.',
      sources: ['ICO: Guidance on AI and data protection', 'NIST: AI Risk Management Framework'],
      articles: [
        ['Describe the system honestly', 'Explain whether AI is used, what task it performs, what information it receives and what it cannot reliably do. Avoid claims such as “fully objective” or “always accurate.” The detail should match the effect on the person: consequential decisions need clearer information and stronger support.'],
        ['Assign accountability across the lifecycle', 'Name owners for design, data, deployment, monitoring, vendor management, incidents and retirement. Keep an inventory of models and dependencies, document intended use and prohibited use, and establish who can pause or roll back a system. Outsourcing technology does not make accountability disappear.'],
        ['Oversight must be usable', 'A reviewer should understand the system’s limits, see relevant evidence and have authority to disagree. Define when human review is required, how uncertainty is handled and what is recorded. Do not treat a person clicking “approve” as meaningful oversight if they lack time or information.'],
        ['Monitor and communicate change', 'Track performance, drift, complaints, data changes, vendor updates and unexpected use. Tell affected users when a material change alters the decision process or available controls. Provide a way to contact a responsible team and challenge errors. Decommission a system when risks cannot be controlled.']
      ],
      prompt: 'Who is accountable for pausing the system in this case, and what evidence should trigger that decision?',
      flow: [
        ['Inventory', 'Record purpose, model, data, vendor and intended users.'],
        ['Assign owners', 'Name accountable people for approval, oversight and incidents.'],
        ['Explain and review', 'Disclose relevant use and provide capable human review.'],
        ['Monitor or stop', 'Define triggers, rollback authority and retirement criteria.']
      ],
      evidence: [['“The AI decided”', 'Find the human owner and the actual decision process.'], ['Vendor model update', 'Check whether validation and risk review must be repeated.'], ['A rising error rate', 'Compare against thresholds and identify who can pause deployment.']],
      questions: [
        ['mcq', 'Why keep an AI system inventory?', ['To identify systems, purposes, owners and dependencies for review', 'To make oversight unnecessary', 'To hide vendor changes', 'To replace testing'], 0, 'An inventory supports accountable management across the lifecycle.'],
        ['tf', 'A human approval click is meaningful oversight even when the reviewer lacks relevant information.', [], false, 'Reviewers need information, time and authority to challenge outputs.'],
        ['mcq', 'A vendor changes a model materially. What should happen?', ['Assess the change, revalidate relevant risks and document approval', 'Assume previous tests cover all future versions', 'Remove the system owner', 'Stop recording performance'], 0, 'Material changes can alter performance and risk.'],
        ['saferisky', 'Case decision: the organization discloses an AI-supported decision and offers a capable human review route.', 'safe', 'Clear explanation and usable review improve accountability.'],
        ['mcq', 'When should a system be paused or retired?', ['When risk cannot be adequately controlled or agreed triggers are met', 'Never', 'Only after the vendor suggests it', 'Whenever a user asks a general question'], 0, 'A defined stop route is part of responsible governance.']
      ]
    },
    {
      id: 'case-remedies', title: 'Complaints, incidents and remedies', colour: '#72564E',
      ref: 'CF-10', subtitle: 'A breach report receives no follow-up',
      summary: 'Map a response from safe intake through review, remedy and learning.',
      sources: ['ICO: Personal data breach guidance', 'NCSC: Incident management guidance'],
      articles: [
        ['Make reporting safe and clear', 'Tell people what can be reported, what information helps, how confidentiality is handled and when to expect a response. Collect only what is needed. Provide an accessible route for people who cannot use the main channel and explain how urgent risks are escalated.'],
        ['Triage and contain', 'Confirm receipt, assess immediate safety and security risks, preserve relevant records and limit further exposure. Assign an owner and record key decisions and times. Do not promise outcomes before facts are established. Statutory notification deadlines and duties depend on the circumstances and jurisdiction.'],
        ['Investigate and communicate', 'Establish a timeline, scope, affected systems and people, evidence sources and uncertainties. Keep communications factual and timely. Where required, notify relevant authorities and affected individuals using approved processes. Do not put sensitive evidence into public channels or ask reporters to disclose unnecessary personal details.'],
        ['Offer appropriate remedy and learn', 'Depending on the facts, a response may include account protection, correction, deletion where applicable, appeal, explanation, compensation or a safety referral. Track completion and test whether the fix worked. Use root-cause findings to update controls, training and product design without blaming the person who reported the issue.']
      ],
      prompt: 'What immediate action, owner and follow-up time should be recorded in this fictional incident?',
      flow: [
        ['Acknowledge safely', 'Confirm receipt, protect the reporter and gather only necessary details.'],
        ['Triage', 'Assess urgency, preserve records, contain exposure and assign an owner.'],
        ['Investigate', 'Build a timeline, verify scope and communicate established facts.'],
        ['Resolve and learn', 'Complete an appropriate remedy, confirm it worked and improve controls.']
      ],
      evidence: [['Unanswered report', 'Check receipt time, assigned owner, escalation and promised response.'], ['Possible data exposure', 'Limit access, preserve records and assess notification duties promptly.'], ['A proposed remedy', 'Record the owner, due date, completion evidence and user communication.']],
      questions: [
        ['mcq', 'What is a sound first response to an urgent report?', ['Acknowledge safely, assess immediate risk and assign an owner', 'Publish the report publicly', 'Delete all relevant records', 'Promise a legal outcome'], 0, 'Triage and ownership enable prompt, careful action.'],
        ['tf', 'Incident reporting deadlines and notification duties are identical in every jurisdiction and situation.', [], false, 'Duties depend on applicable law and the incident circumstances.'],
        ['mcq', 'What should an incident timeline include?', ['Verified events, times, sources and uncertainties', 'Only conclusions', 'Unattributed rumours', 'Personal details unrelated to the report'], 0, 'A factual timeline helps investigation while preserving uncertainty.'],
        ['saferisky', 'Case decision: the response collects only necessary details and confirms who will follow up and when.', 'safe', 'Data minimisation and clear expectations support a safer process.'],
        ['mcq', 'How can a team learn from an incident?', ['Confirm the remedy worked and update the underlying controls', 'Close the ticket without checking', 'Blame the reporter', 'Remove the reporting route'], 0, 'Follow-up verifies the fix and reduces repeat failures.']
      ]
    },
  ];

  function makeQuestion(id, spec) {
    const type = spec[0], q = { id: id, type: type, prompt: spec[1], explanation: spec[4] };
    if (type === 'mcq') { q.options = spec[2]; q.answer = spec[3]; }
    else if (type === 'tf') q.answer = spec[3];
    else { q.text = spec[2]; q.answer = spec[3]; }
    return q;
  }

  const addedUnits = cases.map((c, i) => ({
    id: c.id, title: c.title, colour: c.colour, order: 4 + i,
    caseFile: { reference: c.ref, subtitle: c.subtitle, summary: c.summary }
  }));
  const addedLessons = cases.map((c, i) => {
    const qids = c.questions.map((q, qi) => c.id + '-q' + (qi + 1));
    const steps = c.articles.map((a, ai) => ({
      type: 'article', title: a[0], text: a[1],
      widget: a[2] || (ai === 2 ? { kind: 'flow', steps: c.flow.map(s => ({ title: s[0], note: s[1] })) } : undefined)
    }));
    steps.push({
      type: 'article', title: c.ref + ' · ' + c.subtitle, text: c.summary + ' Review the evidence without assuming that one document proves the whole story.',
      widget: { kind: 'hot', parts: c.evidence.map(e => [e[0], e[1]]) }
    });
    steps.push({ type: 'discussion', prompt: c.prompt });
    steps.push({ type: 'test', questions: qids });
    return {
      id: c.id, unit: c.id, audience: 'adult', order: 1, status: 'draft', reviewed: null,
      title: c.title, sources: c.sources, steps: steps
    };
  });
  const addedQuestions = cases.reduce((all, c) => all.concat(c.questions.map((q, i) => makeQuestion(c.id + '-q' + (i + 1), q))), []);
  content.adultUnits = addedUnits;
  content.lessons = content.lessons.concat(addedLessons);
  content.questions = content.questions.concat(addedQuestions);
  content.course.title = 'Digital Safety and Responsible AI';
  content.course.blurb = '13 topic pathways, including 10 new 18+ case files, with detailed lessons and guided practice.';
  content.course.passMark = 0.6;
})(window);
