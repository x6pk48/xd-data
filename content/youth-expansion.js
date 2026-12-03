/* Additional under-18 lessons for the planetary learning path. */
(function (root) {
  'use strict';
  const content = root.XDATA_CONTENT;
  if (!content) throw new Error('xData base content must load before youth expansion lessons.');

  const units = [
    { id: 'chat-safety', title: 'Kindness Comms', colour: '#2568a5', order: 4, planet: 'Luma Station' },
    { id: 'signal-check', title: 'Signal Check', colour: '#6250a6', order: 5, planet: 'Prism Orbit' },
    { id: 'device-privacy', title: 'Moonbase Privacy', colour: '#167c79', order: 6, planet: 'Harbour Moon' }
  ];
  const lessons = [
    {
      id: 'group-chat-kindness', unit: 'chat-safety', order: 1, title: 'Kindness in group chats',
      articles: [
        ['A group chat is still a real space', 'Messages can reach many people quickly, and a joke can feel different when a whole group sees it. Pause before posting, think about who is included, and avoid sharing someone else’s private words, photos or details without permission.'],
        ['Spot pressure and pile-ons', 'Repeated unwanted messages, humiliating jokes or a group encouraging others to target someone can be upsetting. You do not have to join in or answer immediately. If a conversation starts to feel unsafe, step away and tell a trusted adult.'],
        ['Use the tools calmly', 'You can mute a chat, leave it, block an account or report a message using the app’s safety tools. Keep only the relevant message or account details if a trusted adult needs them to help. Do not forward hurtful content to a bigger audience.'],
        ['Be an upstander without escalating', 'A supportive private message, a calm request to stop, or getting a trusted adult can help. Do not retaliate, threaten anyone, or organise a counter-pile-on. If there is a threat of immediate harm, tell an adult straight away so they can get appropriate help.']
      ],
      reflection: 'What could you do if a group chat starts making one person feel unsafe?',
      questions: [
        ['mcq', 'A group chat is sharing an embarrassing photo of a classmate. What is a kind first choice?', ['Do not forward it; tell a trusted adult if the person may need help', 'Send it to more chats', 'Add a mean caption', 'Ask everyone to vote on it'], 0, 'Not spreading the image avoids making the harm bigger.'],
        ['tf', 'You have to answer a group chat immediately, even when it feels uncomfortable.', false, 'You can pause, mute or leave and ask a trusted adult for support.'],
        ['saferisky', 'A friend asks you to forward a private message so the whole group can laugh at it.', 'risky', 'Private messages should not be shared to embarrass someone.'],
        ['mcq', 'What is an upstander response that avoids escalating a pile-on?', ['Get support from a trusted adult or offer a calm, kind message', 'Threaten the group', 'Create another group to target someone', 'Share the chat publicly'], 0, 'Kind support and adult help are safer than retaliation.'],
        ['mcq', 'When should you tell a trusted adult straight away?', ['When someone is being threatened or may be in immediate danger', 'Only after the chat has thousands of members', 'Never; online problems are not real', 'After forwarding the messages widely'], 0, 'An adult can help respond quickly and safely to threats.']
      ]
    },
    {
      id: 'block-report-support', unit: 'chat-safety', order: 2, title: 'Block, report and get support',
      articles: [
        ['Blocking is a boundary', 'Blocking can stop an account from contacting you through that service. It is okay to use it when messages are unwanted. A block may not remove copied content or stop contact on another account, so tell a trusted adult if the behaviour continues.'],
        ['Report using the real app controls', 'Use the platform’s built-in report option for threats, harassment or unsafe content. Read the category before sending a report and keep the confirmation if one appears. A report asks the service to review something; it does not guarantee a particular outcome.'],
        ['Keep a small, safe record', 'If an adult needs to understand what happened, note the date, account name and a short description. Do not collect or resend intimate images. Do not post screenshots publicly, and ask an adult where a relevant record can be kept safely.'],
        ['Ask for help without blame', 'Tell someone you trust what is happening and what you have already tried. If the first adult is not available, choose another trusted adult, such as a family member, teacher or safeguarding lead. In the UK, Childline is free on 0800 1111; check current local support options if you are elsewhere.']
      ],
      reflection: 'Name one trusted person you could ask for help and one detail you would tell them first.',
      questions: [
        ['mcq', 'What can blocking usually do?', ['Stop an account contacting you through that service', 'Erase every copy of a message everywhere', 'Guarantee the person cannot use another account', 'Replace talking to an adult when you feel unsafe'], 0, 'Blocking is useful but may not stop contact through other routes.'],
        ['tf', 'A platform report always guarantees the service will remove the content.', false, 'A report requests review; the service decides what action to take.'],
        ['saferisky', 'A young person tells a trusted adult when unwanted messages continue after blocking.', 'safe', 'An adult can help assess what else to do.'],
        ['mcq', 'What should you avoid doing with intimate images?', ['Forwarding or posting them as proof', 'Asking a trusted adult for help', 'Using the platform report tool', 'Explaining that an image is involved without sending it'], 0, 'Forwarding intimate material can spread harm; get adult and specialist help.'],
        ['mcq', 'If the first trusted adult is unavailable, what can you do?', ['Choose another trusted adult or safeguarding contact', 'Give up and keep it secret', 'Reply to the sender with private details', 'Post the situation publicly'], 0, 'There should be another safe person or support route to contact.']
      ]
    },
    {
      id: 'check-ai-answers', unit: 'signal-check', order: 1, title: 'Check an AI answer',
      articles: [
        ['AI can sound sure and still be mistaken', 'A chatbot can create a clear-sounding answer that includes made-up details, misses context or gives an old answer. Treat it as a starting point for checking, not as a teacher, doctor or final authority.'],
        ['Check important information elsewhere', 'For schoolwork, compare the answer with your class materials, a trusted book or a reliable website recommended by an adult. Open the source itself and see whether it really says what the chatbot claims. If you cannot check it, say you are unsure.'],
        ['Keep private details out', 'Do not enter your full name, school, address, passwords, private messages or someone else’s personal information into a chatbot. Use a made-up example instead. If you are not sure whether a tool is allowed or safe, ask a parent, teacher or trusted adult first.'],
        ['Use help to learn, not to hide', 'You can ask for a simpler explanation or ideas to practise, then try the work yourself. Follow your teacher’s rules about AI and explain when you used it if asked. Never submit an answer you do not understand as if you created every part.']
      ],
      reflection: 'What is one safe way to check a chatbot answer before using it for school?',
      questions: [
        ['mcq', 'A chatbot gives you a fact for homework. What should you do?', ['Check it in class materials or another reliable source', 'Assume it is true because it sounds confident', 'Share it without reading it', 'Enter your password so it can check'], 0, 'Important facts should be checked against reliable sources.'],
        ['tf', 'A chatbot can make up details even when its answer sounds confident.', true, 'A confident tone does not guarantee accuracy.'],
        ['saferisky', 'You ask a chatbot for a general explanation without entering your name or private information.', 'safe', 'A general question avoids exposing personal information.'],
        ['mcq', 'Which information should stay out of an unapproved chatbot?', ['Your password and private messages', 'A general question about planets', 'A made-up example', 'A request for a definition'], 0, 'Passwords and private information should not be shared with a chatbot.'],
        ['mcq', 'What is a learning-focused way to use AI for school?', ['Ask for practice ideas, then try the work and follow your teacher’s rules', 'Submit an answer you do not understand', 'Use AI to hide copied work', 'Ignore the assignment instructions'], 0, 'Support should help you learn and stay within the assignment rules.']
      ]
    },
    {
      id: 'real-or-edited', unit: 'signal-check', order: 2, title: 'Pause before sharing pictures',
      articles: [
        ['A picture is not proof by itself', 'Images and videos can be edited, taken out of context or generated. A strange detail can be a clue, but visual clues are not a perfect test. Avoid deciding that a person did something based only on one post.'],
        ['Look for trustworthy context', 'Check who first shared the item, when it was posted and whether a reliable source provides context. Search for the story in more than one trustworthy place. If no good source confirms it, do not repeat it as a fact.'],
        ['Think about the person in the picture', 'Sharing an embarrassing or altered image can upset someone even when viewers know it is fake. Never make, request or share sexual images of children. If someone is pressured or threatened, do not forward the image; get a trusted adult or safeguarding lead immediately.'],
        ['Choose a safe next step', 'Pause, avoid reposting, use the platform’s report tool if the content is harmful, and talk to a trusted adult. If someone is in immediate danger, tell an adult or use the emergency help available where you live.']
      ],
      reflection: 'What can you do instead of forwarding a shocking picture you cannot verify?',
      questions: [
        ['mcq', 'A shocking video appears in a chat. What is a careful response?', ['Pause and check reliable sources before believing or sharing it', 'Forward it because it is surprising', 'Assume every visual clue proves it is fake', 'Add a classmate’s name to the caption'], 0, 'Check context and sources rather than reacting to the shock.'],
        ['tf', 'One odd-looking detail can prove for certain that a video is fake.', false, 'Clues are not perfect tests; look for reliable context.'],
        ['saferisky', 'You avoid reposting an embarrassing edited picture and ask a trusted adult for help.', 'safe', 'Not spreading it protects the person and brings in support.'],
        ['mcq', 'Someone is threatened with an intimate image. What should you do?', ['Do not forward the image; tell a trusted adult or safeguarding lead immediately', 'Ask them to send it to you', 'Post it to ask whether it is real', 'Tell them they are to blame'], 0, 'Do not circulate the image; get trusted adult support.'],
        ['mcq', 'If no reliable source confirms a viral claim, what is best?', ['Do not repeat it as fact', 'Make the headline more certain', 'Add a guess about who is responsible', 'Share it before it disappears'], 0, 'Unverified material should not be presented as confirmed.']
      ]
    },
    {
      id: 'deepfake-pause-first', unit: 'signal-check', order: 3, title: 'Deepfakes: pause before sharing',
      articles: [
        ['AI can make or change a picture, video or voice', 'A deepfake is media made or changed with AI to look or sound real. A clip can also be edited or taken out of context. Looking at it once is not enough to know what happened.'],
        ['Big feelings are a good time to pause', 'A shocking, scary or exciting clip can make people want to share quickly. Stop for a moment before forwarding it.', { kind: 'hot', parts: [['Shocking', 'Strong reactions can make a claim feel true before it is checked.'], ['Urgent', 'Pressure to act quickly is a reason to slow down.'], ['Lots of shares', 'Popularity does not prove a clip is real.']] }],
        ['You do not have to decide right away', 'It is okay to say “I’m not sure.” Do not repost a clip just to ask other people if it is true.'],
        ['Choose a safe first move', 'Keep the clip to yourself while you check. If it worries you or involves someone being hurt, talk to a trusted adult.']
      ],
      reflection: 'What could you do when a video makes you want to share it straight away?',
      questions: [
        ['mcq', 'A shocking clip appears in a chat. What is a careful first move?', ['Pause and avoid forwarding it while you check', 'Share it with every group', 'Assume the caption is true', 'Add a classmate’s name'], 0, 'Pausing helps avoid spreading something unverified.'],
        ['tf', 'A video that looks real must show exactly what happened.', false, 'Media can be changed or taken out of context.'],
        ['saferisky', 'You say “I’m not sure” instead of reposting a clip you cannot check.', 'safe', 'It is safer to be honest about uncertainty than to spread a guess.'],
        ['mcq', 'Does a clip become true because lots of people shared it?', ['No, popularity is not proof', 'Yes, every popular post is checked', 'Only if it has music', 'Only if a friend sent it'], 0, 'Views and shares do not prove a claim.'],
        ['mcq', 'A clip worries you because someone may be hurt. What can you do?', ['Talk to a trusted adult', 'Forward it to more people', 'Try to investigate alone', 'Add a mean comment'], 0, 'A trusted adult can help you choose a safe next step.']
      ]
    },
    {
      id: 'deepfake-check-source', unit: 'signal-check', order: 4, title: 'Check who shared it first',
      articles: [
        ['Look for where the clip came from', 'Try to find the first post or the person or organisation that made the recording. A new account or a post with no source may not give enough information.'],
        ['A repost or caption may leave things out', 'Someone can copy a clip and add a new caption. Tap each part to think about what it can tell you.', { kind: 'hot', parts: [['First post', 'Look for the earliest source you can find.'], ['Repost', 'A copy may leave out where or when the clip was made.'], ['Caption', 'A caption is a claim, not proof by itself.']] }],
        ['Check the date and place', 'Ask whether the date, location and event match the story. If you cannot check them, do not fill in the missing pieces with a guess.'],
        ['Ask for help checking', 'Look for another trustworthy source, such as a reliable news report, or ask a trusted adult to help.']
      ],
      reflection: 'What would you check before trusting the caption on a video?',
      questions: [
        ['mcq', 'Where is a good place to start checking a clip?', ['Try to find who first posted it and when', 'Read only the newest caption', 'Count the comments', 'Guess from the music'], 0, 'The first source and date can help put a clip in context.'],
        ['tf', 'A caption is proof that the video shows what it says.', false, 'Captions can be wrong or leave out context.'],
        ['saferisky', 'You compare a clip with another trustworthy source before deciding what it shows.', 'safe', 'A separate source can help check the story.'],
        ['mcq', 'Many posts all copy the same video. Does that mean many people checked it independently?', ['No, they may all copy one source', 'Yes, every copy is a new check', 'It proves the date', 'It proves the caption'], 0, 'Copies of the same post are not separate confirmation.'],
        ['mcq', 'You cannot find a source or check the date. What should you do?', ['Do not share it as true; ask a trusted adult if needed', 'Make up a likely date', 'Forward it before it disappears', 'Add someone’s name'], 0, 'Do not present an unverified claim as fact.']
      ]
    },
    {
      id: 'deepfake-clues-carefully', unit: 'signal-check', order: 5, title: 'Look for clues, not proof',
      articles: [
        ['A strange detail is only a clue', 'A blurry edge, odd sound or strange movement might make you curious. It does not prove a video is fake. Editing, a poor camera or a slow internet connection can also change how a clip looks or sounds.'],
        ['Separate what you see from what you guess', 'Say what is actually on screen, then keep guesses separate.', { kind: 'hot', parts: [['I can see', 'Describe the picture or sound without explaining why it happened.'], ['The post says', 'Name the claim and where it came from.'], ['I do not know', 'Keep unanswered questions open until you can check them.']] }],
        ['Check the story in another place', 'Look for a trustworthy source that is not just copying the same post. Check the date and what happened around the clip.'],
        ['Computer checker tools can be wrong', 'A tool that says “fake” or “real” can make mistakes. Ask a trusted adult before using a checker, and do not upload private videos to a tool you do not know.']
      ],
      reflection: 'Name one thing you can see in a clip and one thing you still cannot know.',
      questions: [
        ['mcq', 'You notice a blurry face edge. What does that prove?', ['Nothing by itself; it is only a clue to check', 'The clip is definitely fake', 'The caption is true', 'The person made the video'], 0, 'One visual detail cannot prove how a clip was made.'],
        ['tf', 'A computer checker can make mistakes.', true, 'Checker tools are not always right.'],
        ['saferisky', 'You describe what you see and keep your guess separate from the facts.', 'safe', 'Separating observation from guesses makes your check clearer.'],
        ['mcq', 'A checker asks you to upload a private video. What is safest?', ['Do not upload it; ask a trusted adult before using the tool', 'Upload it to every checker', 'Post it publicly first', 'Add names to the video'], 0, 'Unknown tools may not protect private videos.'],
        ['mcq', 'Which is an observation?', ['“The sound is hard to hear”', '“The speaker is definitely lying”', '“This proves the whole story”', '“The caption must be right”'], 0, 'An observation describes what you can directly notice.']
      ]
    },
    {
      id: 'deepfake-keep-people-safe', unit: 'signal-check', order: 6, title: 'Keep people safe',
      articles: [
        ['Think about the person in the clip', 'A fake or edited video can still upset or embarrass the person shown in it. Do not forward private, humiliating or intimate images.'],
        ['Do not make the harm bigger', 'Tap a situation to see a safer choice.', { kind: 'hot', parts: [['Embarrassing clip', 'Do not repost it or add a joke about the person.'], ['Private image', 'Do not ask for it, save it or send it to someone else.'], ['Threat or pressure', 'Tell a trusted adult; do not handle it alone.']] }],
        ['Use the report tool with adult help', 'If something is hurtful or unsafe, a trusted adult can help use the app’s report tool. Do not send the clip around to prove what happened.'],
        ['Get help right away if needed', 'If someone may be in immediate danger, tell a trusted adult straight away so they can get the right help.']
      ],
      reflection: 'How can you help someone without forwarding a harmful clip?',
      questions: [
        ['mcq', 'A class chat shares an embarrassing edited video. What is a kind choice?', ['Do not forward it; get a trusted adult if someone needs help', 'Add a joke and send it on', 'Ask everyone to rate it', 'Post it on another app'], 0, 'Not sharing it helps stop the harm spreading.'],
        ['tf', 'Forwarding a private image to a bigger group is a safe way to ask if it is real.', false, 'Do not spread private or intimate material.'],
        ['saferisky', 'You tell a trusted adult about a threat without sending them the harmful clip.', 'safe', 'You can ask for help without forwarding the material.'],
        ['mcq', 'Someone says they are being threatened with a private image. What should you do?', ['Tell a trusted adult or safeguarding contact right away', 'Ask them to send you the image', 'Post the threat publicly', 'Blame them'], 0, 'A trusted adult can help respond safely and quickly.'],
        ['mcq', 'Why should you avoid reposting a harmful clip with a warning?', ['People may still see or copy it, spreading the harm', 'Warnings make every repost private', 'It proves the video is fake', 'It deletes the original'], 0, 'A warning does not stop people seeing or copying the clip.']
      ]
    },
    {
      id: 'deepfake-voice-check', unit: 'signal-check', order: 7, title: 'Check a surprising voice message',
      articles: [
        ['A voice can be copied', 'AI can make a voice sound like someone you know. Hearing a familiar voice is not enough to prove who sent a message.'],
        ['Use a number you already know', 'If a voice message asks for money, a password or a code, pause. Check by calling the person using a number already saved in your contacts, not a number in the message.'],
        ['Keep secret codes private', 'Never send a password or sign-in code because a message asks for it. If you are unsure, put the phone down and ask a trusted adult to help.'],
        ['Report and get support', 'Do not forward a worrying voice message as a joke or a warning. A trusted adult can help check it, report it and decide what to do next.']
      ],
      reflection: 'What could you do if a voice message from someone you know asks for money urgently?',
      questions: [
        ['mcq', 'A voice that sounds like a family member asks for money. What is safest?', ['Call them using a number you already know and check with a trusted adult', 'Send the money quickly', 'Call only the number in the message', 'Forward the recording to the whole class'], 0, 'A known contact route helps check the request independently.'],
        ['tf', 'A familiar-sounding voice proves who sent the message.', false, 'Voices can be copied or recordings can be misleading.'],
        ['saferisky', 'You keep a sign-in code private and ask an adult to help check the message.', 'safe', 'Passwords and codes should not be shared.'],
        ['mcq', 'Which number should you use to check an urgent request?', ['A number already saved or otherwise known to you', 'A new number in the surprising message', 'A number posted by a stranger', 'No check is needed'], 0, 'Use an independent contact route you already trust.'],
        ['mcq', 'What should you do with a worrying voice message?', ['Ask a trusted adult for help instead of forwarding it', 'Send it to more people as a joke', 'Post the person’s phone number', 'Reply with a password'], 0, 'A trusted adult can help check and report it safely.']
      ]
    },
    {
      id: 'location-and-permissions', unit: 'device-privacy', order: 1, title: 'Location and app permissions',
      articles: [
        ['Location can reveal routines', 'A location tag or live location may show where you are or where you often go. Before sharing it, think about who can see it, how long it stays available and whether it is really needed.'],
        ['Choose only what an app needs', 'Apps may ask to use a camera, microphone, contacts or location. Ask a trusted adult to help review the request and device settings. If a permission does not make sense for the app, you can often deny it or choose a more limited option.'],
        ['Check the audience', 'A post shared with friends can be copied or shown to other people. Review who can see your profile, posts and location. Avoid posting a live update that tells strangers where you are right now.'],
        ['Change your mind safely', 'You can often change app permissions later in device settings. If a location-sharing feature worries you, ask a trusted adult to review it with you rather than trying to manage a risky situation alone.']
      ],
      reflection: 'Which permission would you ask an adult to help you review, and why?',
      questions: [
        ['mcq', 'An app asks for location access but does not seem to need it. What can you do?', ['Ask a trusted adult to review the request and consider denying it', 'Automatically allow every permission', 'Share your home address in a public post', 'Give the app your password'], 0, 'Review whether the permission fits the app’s purpose.'],
        ['tf', 'A live location post can reveal where you are right now.', true, 'Live location can show your current whereabouts to its audience.'],
        ['saferisky', 'You ask a trusted adult to help check who can see your location before turning on sharing.', 'safe', 'Checking the audience and purpose helps you make an informed choice.'],
        ['mcq', 'Where can app permissions often be reviewed?', ['In the device settings', 'In a public comment', 'By sending your password to the app', 'Only by deleting your device'], 0, 'Most devices provide controls to review app permissions.'],
        ['mcq', 'Why can a friends-only post still need care?', ['Someone could copy it or show it to others', 'It can never be seen by anyone', 'It automatically deletes itself', 'It hides your location from the app'], 0, 'A limited audience cannot guarantee that content will not be reshared.']
      ]
    },
    {
      id: 'account-recovery-basics', unit: 'device-privacy', order: 2, title: 'If an account feels unsafe',
      articles: [
        ['Notice warning signs', 'You may see a login you do not recognise, a changed profile detail or a message you did not send. Do not panic or blame yourself. Ask a trusted adult to help check the account using the service’s official app or website.'],
        ['Use official recovery', 'Go to the service directly rather than using a link in a suspicious message. Follow its account recovery steps with a trusted adult. Never tell another person your password or one-time security code, even if they claim they are helping.'],
        ['Protect other accounts', 'If the same password was used elsewhere, ask an adult to help change those passwords to different, strong ones. Start with the email account that helps reset other accounts. Turn on extra sign-in checks where available.'],
        ['Report and get support', 'Use the platform’s help or report controls, and tell a trusted adult if someone is threatening or contacting you. Do not negotiate with a threatening person or send them money, codes or more pictures. If you feel in immediate danger, tell an adult right away.']
      ],
      reflection: 'Who could help you reach the official recovery page if an account seemed unsafe?',
      questions: [
        ['mcq', 'You notice a login you do not recognise. What is a safe first step?', ['Tell a trusted adult and use the service’s official recovery route', 'Click a recovery link in a surprising message', 'Share your one-time code with a stranger', 'Ignore every warning forever'], 0, 'A trusted adult can help use the official account recovery process.'],
        ['tf', 'You should give a helper your one-time security code so they can sign in for you.', false, 'Never share passwords or one-time codes with another person.'],
        ['saferisky', 'You open the official app yourself and ask an adult to help secure the account.', 'safe', 'Using the official app avoids suspicious recovery links.'],
        ['mcq', 'If the same password was used on several accounts, what should happen?', ['Change those passwords to different ones, starting with important recovery accounts', 'Keep using it because it is familiar', 'Send it to the person who contacted you', 'Post it so friends can check it'], 0, 'Unique passwords help prevent one compromised account opening others.'],
        ['mcq', 'Someone threatens you and asks for a code or more pictures. What should you do?', ['Do not send anything; tell a trusted adult immediately', 'Send one item to make them stop', 'Negotiate alone for a long time', 'Forward the request publicly'], 0, 'Do not comply with threats; get trusted adult support promptly.']
      ]
    }
  ];
  const questions = [];
  const addedLessons = lessons.map(lesson => {
    const qids = lesson.questions.map((_, i) => lesson.id + '-q' + (i + 1));
    const steps = lesson.articles.map((a, i) => ({
      type: 'article', title: a[0], text: a[1],
      widget: a[2] || (i === 1 ? {
        kind: 'flow',
        steps: [
          { title: 'Pause', note: 'Do not rush or respond to pressure.' },
          { title: 'Check', note: 'Use the official app or ask a trusted adult.' },
          { title: 'Choose', note: 'Use a safe setting, block or report if needed.' },
          { title: 'Get support', note: 'Tell a trusted person if you feel worried or unsafe.' }
        ]
      } : undefined)
    }));
    steps.push({ type: 'discussion', prompt: lesson.reflection });
    steps.push({ type: 'test', questions: qids });
    lesson.questions.forEach((spec, i) => {
      const [type, prompt, data, answer, explanation] = spec;
      const q = { id: qids[i], type: type, prompt: type === 'saferisky' ? 'Safe or risky?' : prompt,
        explanation: type === 'mcq' ? explanation : answer };
      if (type === 'mcq') { q.options = data; q.answer = answer; }
      else if (type === 'tf') q.answer = data;
      else { q.text = prompt; q.answer = data; }
      questions.push(q);
    });
    return {
      id: lesson.id, unit: lesson.unit, title: lesson.title, order: lesson.order,
      audience: 'youth', status: 'draft', reviewed: null,
      sources: ['NCSC: Children and young people online safety guidance', 'Childline: online safety support'],
      steps: steps
    };
  });
  content.units = content.units.concat(units);
  content.lessons = content.lessons.concat(addedLessons);
  content.questions = content.questions.concat(questions);
})(window);
