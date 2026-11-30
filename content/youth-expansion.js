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
      widget: i === 1 ? {
        kind: 'flow',
        steps: [
          { title: 'Pause', note: 'Do not rush or respond to pressure.' },
          { title: 'Check', note: 'Use the official app or ask a trusted adult.' },
          { title: 'Choose', note: 'Use a safe setting, block or report if needed.' },
          { title: 'Get support', note: 'Tell a trusted person if you feel worried or unsafe.' }
        ]
      } : undefined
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
