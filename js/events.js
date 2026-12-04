'use strict';

// Fictional scenes, not accounts of particular historical events.
// Setting data supplies every era-specific noun. The engine reduces the
// weather shock when the character already has the `prepared` flag.
// Resilience describes available coping capacity, never a person's worth.
const LEGACY_EVENTS = [
  {
    id: 'foundation',
    kind: 'preparation',
    title: 'Before the Season Turns',
    scene: '{name} notices that ordinary days in {place} leave little room for surprises. Work, meals, and obligations compete for the same small reserve of time. Rather than predict every danger, {name} asks for help at {supportPlace}. Together, people consider which modest preparations could protect a household without exhausting it before trouble arrives.',
    context: 'Preparation cannot prevent every disruption, but modest reserves, trusted relationships, and shared knowledge can widen the choices available when conditions change.',
    shock: {},
    tags: ['SDG 3', 'SDG 11', 'SDG 13'],
    choices: [
      {
        title: 'Build a modest reserve',
        description: 'Set aside supplies and agree on a safer gathering place.',
        effects: { resources: -8, resilience: 7, safety: 6 },
        flags: ['prepared'],
        legacy: { care: 2, knowledge: 2, community: 1, nature: 0, courage: 2 },
        people: 3,
        outcome: 'Your reserve is small, but it creates breathing room. Naming a gathering place makes preparation easier to share. Spending now limits other purchases; it does not promise protection from every future disruption.'
      },
      {
        title: 'Exchange dependable support',
        description: 'Offer practical help in return for a reliable mutual promise.',
        effects: { resources: -4, community: 7, relationships: 6 },
        flags: ['network'],
        legacy: { care: 3, knowledge: 1, community: 5, nature: 0, courage: 1 },
        people: 5,
        outcome: 'You establish who can offer which kind of help, rather than assuming everyone has equal reserves. The exchange takes time away from earning, yet makes asking for assistance less uncertain.'
      },
      {
        title: 'Learn with an elder',
        description: 'Practice useful skills while accepting less time for paid work.',
        effects: { resources: -5, education: 8, resilience: 4 },
        flags: ['mentor'],
        legacy: { care: 1, knowledge: 5, community: 2, nature: 0, courage: 1 },
        people: 2,
        outcome: 'A patient teacher helps you practice, question, and repeat a useful skill. Learning costs time and does not remove uncertainty, but you gain a method for testing your understanding before relying on it.'
      }
    ]
  },
  {
    id: 'weather',
    kind: 'disruption',
    title: 'An Unsettled Season',
    scene: '{hazard} interrupts familiar routes through {place}. Some households have reserves; others must choose between reaching work and protecting their remaining supplies. {name} finds that yesterday’s plan no longer fits today’s conditions. At {supportPlace}, people compare what they have observed and consider safer movement, shared shelter, and the needs of those unable to travel.',
    context: 'Environmental disruptions expose unequal access to shelter and reserves; preparation and cooperation can reduce harm without making individuals responsible for the hazard.',
    shock: { resilience: -8, health: -4, resources: -7, safety: -8 },
    tags: ['SDG 3', 'SDG 11', 'SDG 13'],
    choices: [
      {
        title: 'Protect the household first',
        description: 'Use available preparations, suspend work, and choose a safer shelter.',
        effects: { resources: -5, safety: 12, health: 5, resilience: 3 },
        flags: ['prepared', 'rested'],
        legacy: { care: 4, knowledge: 1, community: 0, nature: 0, courage: 2 },
        people: 3,
        outcome: 'You protect immediate needs instead of trying to save everything. Earlier preparation reduces the disruption’s impact when available; otherwise you improvise. Lost earnings matter, but sheltering is a valid response, not a failure of courage.'
      },
      {
        title: 'Coordinate a shared refuge',
        description: 'Spend supplies helping neighbors identify safe routes and shared shelter.',
        effects: { resources: -7, community: 9, safety: 8, relationships: 4 },
        flags: ['network', 'organized'],
        legacy: { care: 5, knowledge: 2, community: 6, nature: 0, courage: 4 },
        people: 8,
        outcome: 'Neighbors divide tasks and avoid sending everyone into danger. Shared observations improve decisions, although no route is guaranteed safe. You use precious supplies, so the group also agrees when to stop and seek shelter.'
      },
      {
        title: 'Pause and reassess',
        description: 'Leave threatened belongings behind and ask others about safer options.',
        effects: { resources: -6, resilience: 8, safety: 7, health: 4 },
        flags: ['rested'],
        legacy: { care: 2, knowledge: 3, community: 1, nature: 0, courage: 3 },
        people: 2,
        outcome: 'You accept a material loss to avoid a larger risk. Asking for help reveals an option you could not see alone. Rest and reassessment preserve capacity for recovery rather than demanding immediate action.'
      }
    ]
  },
  {
    id: 'ecosystem',
    kind: 'recovery',
    title: 'Room for Life to Return',
    scene: 'Near {place}, {nature} shows signs of strain. People disagree about whether recovery is affordable when daily needs remain urgent. {name} joins a walk to observe what still thrives and what has disappeared. Restoring living systems would require resources, patient attention, and limits on use, while households need alternatives that do not simply shift the burden elsewhere.',
    context: 'Ecosystem recovery supports livelihoods and safety over time, but restoration works best when people share costs and protect access to essential needs.',
    shock: { resources: -3, resilience: -3 },
    tags: ['SDG 6', 'SDG 13', 'SDG 15'],
    choices: [
      {
        title: 'Restore a small area',
        description: 'Invest supplies and labor in restoring a manageable living patch.',
        effects: { resources: -9, education: 5, community: 5, resilience: 4 },
        flags: ['ecorestored'],
        legacy: { care: 1, knowledge: 3, community: 3, nature: 7, courage: 2 },
        people: 5,
        outcome: 'You begin with a patch the group can actually tend. Recovery is uneven, so people watch and adjust rather than declare success immediately. The investment reduces current reserves while creating a shared responsibility for living systems.',
        delayed: { after: 2, effects: { resources: 5, health: 3, safety: 3 }, text: 'Continued tending helps the restored patch recover; modest benefits arrive, rather than an instant cure for environmental damage.' }
      },
      {
        title: 'Agree on careful use',
        description: 'Spend time negotiating limits alongside alternatives for households needing supplies.',
        effects: { resources: -5, community: 8, education: 4, safety: 2 },
        flags: ['organized'],
        legacy: { care: 3, knowledge: 3, community: 5, nature: 5, courage: 2 },
        people: 8,
        outcome: 'The agreement pairs reduced use with practical alternatives, avoiding a rule only comfortable households can follow. Discussion costs time and some income. Shared observation helps people revise limits when needs or conditions change.'
      },
      {
        title: 'Observe before expanding',
        description: 'Fund small protective measures while learning which recovery efforts endure.',
        effects: { resources: -4, education: 8, resilience: 3, safety: 2 },
        flags: ['mentor'],
        legacy: { care: 1, knowledge: 5, community: 1, nature: 4, courage: 1 },
        people: 3,
        outcome: 'You protect what remains and record changes through shared memory. A smaller commitment leaves more resources for immediate needs. Waiting for evidence is not indifference when it includes concrete protection and a plan to revisit decisions.'
      }
    ]
  },
  {
    id: 'food',
    kind: 'essential-needs',
    title: 'A Table That Can Sustain',
    scene: 'The supply of {food} in {place} has become less dependable. Some stores are spoiled, water for preparation needs attention, and households with fewer resources have the narrowest choices. {name} meets neighbors to discuss a diverse, accessible, nutritious supply. They must consider clean water, safer storage, fair sharing, and how food production affects {nature}.',
    context: 'Food security includes reliable access, nutrition, safe preparation, and storage; diverse supplies and fair cooperation can reduce vulnerability without exhausting local ecosystems.',
    shock: { health: -4, resources: -5, resilience: -3 },
    tags: ['SDG 2', 'SDG 3', 'SDG 6', 'SDG 12'],
    choices: [
      {
        title: 'Improve water and storage',
        description: 'Spend reserves protecting clean water and separating spoiled from usable food.',
        effects: { resources: -8, health: 10, safety: 5, education: 3 },
        flags: ['foodsecure', 'prepared'],
        legacy: { care: 5, knowledge: 4, community: 2, nature: 1, courage: 1 },
        people: 5,
        outcome: 'You protect clean water, discard unsafe portions, and use storage suited to local conditions. Waste and expense are painful, but unsafe food is not a bargain. These safeguards support health without assuming every household has identical equipment.',
        delayed: { after: 1, effects: { resources: 4, health: 3 }, text: 'Better storage and careful handling reduce later losses, leaving more safe food available for ordinary meals.' }
      },
      {
        title: 'Share a diverse supply',
        description: 'Pool contributions so smaller households can access varied nourishing meals.',
        effects: { resources: -7, community: 8, health: 7, relationships: 3 },
        flags: ['foodsecure', 'network'],
        legacy: { care: 6, knowledge: 2, community: 6, nature: 2, courage: 2 },
        people: 8,
        outcome: 'People contribute what they can rather than buying equal shares. Varied food reaches households previously excluded, with safe preparation still essential. Your own reserve shrinks, so the group plans manageable contributions instead of relying on endless generosity.'
      },
      {
        title: 'Secure a smaller supply',
        description: 'Buy fewer reliable foods and arrange help preparing them safely.',
        effects: { resources: -4, health: 6, resilience: 5, safety: 3 },
        flags: ['foodsecure'],
        legacy: { care: 3, knowledge: 2, community: 1, nature: 2, courage: 1 },
        people: 2,
        outcome: 'You choose a manageable supply and seek help making it nourishing and safe. Variety remains limited, but protecting essential meals is a sound first step. Sustainable improvement can begin at household scale without blaming people for scarcity.'
      }
    ]
  },
  {
    id: 'setback',
    kind: 'personal-resilience',
    title: 'After a Difficult Loss',
    scene: 'An important personal loss unsettles {name}. Familiar tasks feel heavier, and the pace of life in {place} offers little space to understand what has changed. There is no single correct way to feel. With {family}, {name} considers whether to seek company, reduce obligations, or rebuild one small routine before attempting larger decisions.',
    context: 'Loss and stress can reduce coping capacity without revealing a character flaw; recovery may involve rest, practical support, and uneven changes over time.',
    shock: { resilience: -10, health: -3, relationships: -2 },
    tags: ['SDG 3', 'SDG 10'],
    choices: [
      {
        title: 'Ask for practical help',
        description: 'Tell trusted people what feels difficult and request manageable assistance.',
        effects: { resources: -3, relationships: 8, resilience: 7, community: 3 },
        flags: ['network'],
        legacy: { care: 4, knowledge: 1, community: 3, nature: 0, courage: 4 },
        people: 3,
        outcome: 'You explain a concrete need instead of having to justify your feelings. Support does not erase the loss. It makes daily demands more manageable, helping you recover after setbacks without treating distress as personal failure.'
      },
      {
        title: 'Reduce your commitments',
        description: 'Accept lower earnings while protecting sleep, meals, and quiet time.',
        effects: { resources: -6, health: 8, resilience: 8 },
        flags: ['rested'],
        legacy: { care: 3, knowledge: 1, community: 0, nature: 0, courage: 2 },
        people: 1,
        outcome: 'You give yourself permission to do less. Lower earnings create a real constraint, yet rest supports your ability to decide what comes next. Grief has no required timetable, and withdrawal from some demands can be protective.'
      },
      {
        title: 'Rebuild one small routine',
        description: 'Choose a simple daily task and share its burden when needed.',
        effects: { resources: -2, resilience: 6, education: 3, health: 3 },
        flags: [],
        legacy: { care: 2, knowledge: 3, community: 1, nature: 0, courage: 3 },
        people: 2,
        outcome: 'A modest routine offers structure without demanding that you feel better immediately. Some days it remains difficult. You adjust the task and accept help, measuring progress by what is sustainable rather than by a performance of toughness.',
        delayed: { after: 2, effects: { resilience: 4, health: 2 }, text: 'Repeating a manageable routine gives you a steadier foothold, even though the loss still matters.' }
      }
    ]
  },
  {
    id: 'reflection',
    kind: 'preservation',
    title: 'What We Choose to Carry',
    scene: '{name} gathers with others at {learningPlace} to remember ways people have met difficult times. A familiar practice means different things to different households. Some want it preserved unchanged; others need room to adapt it. Sharing lessons could strengthen continuity, provided nobody is required to reveal painful experiences or treat every inherited custom as beyond question.',
    context: 'Preserving traditions can support belonging, while honest reflection keeps useful knowledge adaptable; people should control which personal experiences they choose to share.',
    shock: {},
    tags: ['SDG 4', 'SDG 11'],
    choices: [
      {
        title: 'Teach a living tradition',
        description: 'Spend working time demonstrating a practice and inviting respectful adaptations.',
        effects: { resources: -5, education: 7, relationships: 5, community: 4 },
        flags: ['culture', 'mentor'],
        legacy: { care: 2, knowledge: 6, community: 4, nature: 1, courage: 2 },
        people: 6,
        outcome: 'You pass on a practice while explaining why it matters, not merely how it is done. Others adapt it to their needs. The time costs earnings, but preservation gains strength when participation is voluntary and thoughtful.'
      },
      {
        title: 'Share an imperfect lesson',
        description: 'Describe a mistake without naming people who prefer their privacy.',
        effects: { resilience: -2, education: 8, community: 5, relationships: 3 },
        flags: ['mentor'],
        legacy: { care: 3, knowledge: 7, community: 3, nature: 0, courage: 4 },
        people: 5,
        outcome: 'Speaking honestly takes emotional effort. Your lesson focuses on changing the response, not finding someone to blame. Listeners see that learning from mistakes can preserve dignity and help the next person face uncertainty with more options.'
      },
      {
        title: 'Keep a quiet memory',
        description: 'Set aside supplies for a private remembrance with trusted companions.',
        effects: { resources: -3, resilience: 6, relationships: 5 },
        flags: ['culture', 'rested'],
        legacy: { care: 3, knowledge: 2, community: 1, nature: 0, courage: 1 },
        people: 2,
        outcome: 'You preserve a memory without turning it into a public account. Quiet continuity can be meaningful too. The small expense narrows other choices, but you retain control over your story and the company you welcome.'
      }
    ]
  },
  {
    id: 'freedom',
    kind: 'inequality',
    title: 'A Narrowed Choice',
    scene: 'A local arrangement in {place} gives some households more control over their time and resources than others. {name} encounters a restriction that limits an ordinary opportunity. Its effects are not deserved or evidence of lesser ability. People at {supportPlace} discuss practical ways to widen choices while weighing the risks of challenging those who benefit.',
    context: 'Unequal power can restrict opportunity independently of effort or ability; collective support and safer alternatives may widen agency without requiring reckless confrontation.',
    shock: { resilience: -5, resources: -4, safety: -3 },
    tags: ['SDG 10', 'SDG 16'],
    choices: [
      {
        title: 'Seek a supported exception',
        description: 'Spend resources finding trusted advocates before making a limited request.',
        effects: { resources: -6, relationships: 6, safety: 4, resilience: 4 },
        flags: ['network'],
        legacy: { care: 2, knowledge: 3, community: 3, nature: 0, courage: 4 },
        people: 3,
        outcome: 'Trusted supporters help you frame a specific request and consider possible repercussions. An exception does not repair the wider inequality. Still, seeking a safer opening can preserve agency when direct confrontation would carry too much risk.'
      },
      {
        title: 'Build a shared response',
        description: 'Give time to organizing mutual support around a carefully chosen demand.',
        effects: { resources: -5, safety: -2, community: 9, resilience: 5, education: 3 },
        flags: ['organized', 'network'],
        legacy: { care: 3, knowledge: 3, community: 6, nature: 0, courage: 5 },
        people: 7,
        outcome: 'People choose a limited goal and share the burden of pursuing it. Some risk remains, so participation includes an option to step back. Cooperation strengthens your position without guaranteeing that those holding power will listen.',
        delayed: { after: 2, effects: { community: 4, relationships: 3 }, text: 'The shared effort leaves a support network that remains useful even where the original restriction persists.' }
      },
      {
        title: 'Protect a safer route',
        description: 'Accept fewer resources while pursuing an available, less exposed opportunity.',
        effects: { resources: -4, safety: 7, resilience: 5, education: 2 },
        flags: [],
        legacy: { care: 2, knowledge: 2, community: 0, nature: 0, courage: 2 },
        people: 1,
        outcome: 'You choose a route with less immediate danger, though it offers fewer resources. Avoiding confrontation does not endorse the restriction. Protecting yourself today can keep other possibilities open when the balance of power later changes.'
      }
    ]
  },
  {
    id: 'learning',
    kind: 'learning',
    title: 'A Lesson Not Yet Learned',
    scene: 'At {learningPlace}, {name} tries a useful task and makes an ordinary mistake. The result wastes some materials, but nobody is harmed. Another learner admits having struggled with the same step. Time and supplies are limited, leaving a choice between guided practice, shared experimentation, and returning to a simpler method until more support is available.',
    context: 'Learning grows through practice, feedback, and room to revise mistakes; access to patient support matters as much as individual determination or confidence.',
    shock: { resources: -3, resilience: -3 },
    tags: ['SDG 4', 'SDG 8'],
    choices: [
      {
        title: 'Practice with guidance',
        description: 'Pay with time and supplies for patient, stepwise instruction.',
        effects: { resources: -5, education: 10, resilience: 4 },
        flags: ['mentor'],
        legacy: { care: 1, knowledge: 6, community: 1, nature: 0, courage: 2 },
        people: 2,
        outcome: 'A teacher helps you isolate the difficult step instead of repeating the whole failure. Learning from mistakes becomes a practical process, not a judgment of intelligence. Extra practice costs materials but improves your next attempt.',
        delayed: { after: 2, effects: { resources: 5, education: 3 }, text: 'The practiced skill reduces avoidable waste on later work, gradually returning some of the learning investment.' }
      },
      {
        title: 'Learn beside another learner',
        description: 'Use extra materials to compare attempts and exchange helpful observations.',
        effects: { resources: -6, education: 7, relationships: 6, community: 2 },
        flags: ['network'],
        legacy: { care: 2, knowledge: 5, community: 3, nature: 0, courage: 2 },
        people: 3,
        outcome: 'Comparing attempts reveals that different people need different explanations. Shared learning still uses materials, and you check results rather than assuming agreement means accuracy. Mutual patience makes it easier to ask questions before a small error grows.'
      },
      {
        title: 'Use the simpler method',
        description: 'Accept lower returns while consolidating a skill you already understand.',
        effects: { resources: -3, safety: 4, resilience: 5, education: 3 },
        flags: [],
        legacy: { care: 1, knowledge: 3, community: 0, nature: 0, courage: 1 },
        people: 1,
        outcome: 'You return to a dependable method without declaring the harder skill impossible. Lower returns are the cost of reducing uncertainty now. Revisiting the challenge later, with better support, remains a sensible option rather than unfinished business.'
      }
    ]
  },
  {
    id: 'work',
    kind: 'livelihood',
    title: 'The Weight of a Livelihood',
    scene: '{occupation} work gives {name} a way to support daily life, but recent demands leave little time for meals and rest. In {place}, another worker suggests changing how tasks are shared. Better earnings, safer pacing, and learning a different skill each require something that is scarce. No choice can remove every pressure at once.',
    context: 'Livelihood resilience depends on safe conditions, fair support, and alternatives; earning more is not automatically beneficial when health and recovery are repeatedly sacrificed.',
    shock: { health: -4, resilience: -3 },
    tags: ['SDG 3', 'SDG 8'],
    choices: [
      {
        title: 'Choose a sustainable pace',
        description: 'Take fewer tasks while protecting meals, rest, and safer methods.',
        effects: { resources: -5, health: 8, safety: 5, resilience: 3 },
        flags: ['rested'],
        legacy: { care: 3, knowledge: 2, community: 0, nature: 0, courage: 2 },
        people: 2,
        outcome: 'You earn less but reduce the strain that was making work harder to sustain. A boundary is not a cure for unfair conditions. It is a practical way to protect capacity while considering other options.'
      },
      {
        title: 'Share the demanding tasks',
        description: 'Contribute supplies to a cooperative arrangement with clear responsibilities.',
        effects: { resources: -4, community: 7, relationships: 5, safety: 4 },
        flags: ['organized', 'network'],
        legacy: { care: 3, knowledge: 2, community: 5, nature: 1, courage: 2 },
        people: 5,
        outcome: 'Workers agree who does what and when help is needed. Coordination takes resources, and fairness requires ongoing attention. Shared responsibility reduces dependence on any one person working beyond their limits to keep everyone afloat.'
      },
      {
        title: 'Learn an additional skill',
        description: 'Spend savings and focused effort exploring a second source of livelihood.',
        effects: { resources: -7, resilience: -2, education: 9, safety: 3, relationships: 2 },
        flags: ['mentor'],
        legacy: { care: 1, knowledge: 6, community: 1, nature: 0, courage: 3 },
        people: 2,
        outcome: 'A second skill offers possibilities rather than a guaranteed new income. Learning adds strain now, so you limit practice to manageable periods. Diversifying can help later when it does not become another demand for constant effort.',
        delayed: { after: 2, effects: { resources: 7, resilience: 3 }, text: 'An opportunity to use the additional skill brings a modest return and reduces dependence on one kind of work.' }
      }
    ]
  },
  {
    id: 'care',
    kind: 'community-care',
    title: 'The Work of Caring',
    scene: 'Someone close to {name} needs help with ordinary tasks for a while. The need is real, but so are the household’s limits. With {family}, {name} considers how meals, company, rest, and work might be arranged. People at {supportPlace} can offer some assistance if asked, though none can carry every responsibility alone.',
    context: 'Care strengthens resilience when responsibilities and rest are shared; needing help or setting limits does not make a person less deserving of support.',
    shock: { resilience: -4, resources: -3 },
    tags: ['SDG 3', 'SDG 10'],
    choices: [
      {
        title: 'Arrange a shared rota',
        description: 'Spend supplies coordinating short visits and clear tasks among willing helpers.',
        effects: { resources: -5, relationships: 7, community: 6, health: 3 },
        flags: ['network', 'organized'],
        legacy: { care: 7, knowledge: 2, community: 5, nature: 0, courage: 2 },
        people: 6,
        outcome: 'Short, specific commitments are easier to sustain than a vague promise to help. You check the wishes of the person receiving care. Coordination costs resources but protects both their dignity and the helpers’ ability to rest.'
      },
      {
        title: 'Give focused personal care',
        description: 'Reduce earning time to provide company, meals, and attentive assistance.',
        effects: { resources: -7, relationships: 9, health: 4, resilience: 2 },
        flags: [],
        legacy: { care: 7, knowledge: 1, community: 1, nature: 0, courage: 2 },
        people: 2,
        outcome: 'Your focused presence makes daily life easier for someone you value. Lost earnings are substantial, so you set a time to review the arrangement. Caring well includes noticing when your own reserves need support.'
      },
      {
        title: 'Ask for respite',
        description: 'Offer a smaller contribution while asking others to cover essential needs.',
        effects: { resources: -3, resilience: 8, health: 5, relationships: 2 },
        flags: ['rested', 'network'],
        legacy: { care: 4, knowledge: 2, community: 2, nature: 0, courage: 3 },
        people: 3,
        outcome: 'You name your limits before exhaustion makes them impossible to ignore. Others cover essential needs while you recover. Respite does not diminish your care; it makes a smaller, reliable contribution possible without promising more than you can give.'
      }
    ]
  },
  {
    id: 'migration',
    kind: 'transition',
    title: 'Between Familiar Places',
    scene: 'Changing conditions make {name} consider leaving a familiar part of {place}. Staying would preserve relationships and known routines, while moving might open a different livelihood. Neither route is certain. Before deciding, {name} speaks with people who know the journey and asks what support could remain available to those who move and those who stay.',
    context: 'Movement and staying can both be resilient choices; reliable information, continued relationships, and practical safeguards matter more than treating migration as inevitable progress.',
    shock: { resilience: -4, resources: -3, relationships: -3 },
    tags: ['SDG 8', 'SDG 10', 'SDG 11'],
    choices: [
      {
        title: 'Move with a support plan',
        description: 'Spend reserves confirming a destination, safer route, and trusted contact.',
        effects: { resources: -8, safety: 6, resilience: 5, education: 4 },
        flags: ['prepared', 'network'],
        legacy: { care: 2, knowledge: 4, community: 2, nature: 0, courage: 5 },
        people: 3,
        outcome: 'You make the journey with clearer expectations and someone prepared to receive you. Planning cannot remove every danger or guarantee work. It reduces avoidable uncertainty while leaving room to reassess if conditions differ from what you were told.',
        delayed: { after: 2, effects: { resources: 5, relationships: 3 }, text: 'A trusted contact helps you establish a modest routine and find an initial source of support in the new surroundings.' }
      },
      {
        title: 'Stay and adapt locally',
        description: 'Invest in nearby opportunities while preserving dependable relationships and routines.',
        effects: { resources: -5, relationships: 7, community: 4, education: 3 },
        flags: ['network'],
        legacy: { care: 3, knowledge: 3, community: 4, nature: 1, courage: 2 },
        people: 4,
        outcome: 'You choose familiarity as a resource rather than dismissing it as fear. Local adaptation costs savings and may offer limited returns. Remaining connected helps you watch changing conditions and reconsider movement without treating staying as failure.'
      },
      {
        title: 'Delay the decision',
        description: 'Accept lost opportunities while gathering information and strengthening essential reserves.',
        effects: { resources: -3, education: 6, safety: 4, resilience: 4 },
        flags: ['prepared'],
        legacy: { care: 2, knowledge: 4, community: 1, nature: 0, courage: 1 },
        people: 2,
        outcome: 'You postpone a large commitment and investigate what you cannot yet verify. Some opportunities pass while you wait. A deliberate pause can still be protective when paired with concrete questions, basic reserves, and a point for reconsideration.'
      }
    ]
  },
  {
    id: 'trust',
    kind: 'cooperation',
    title: 'An Agreement Under Strain',
    scene: 'A shared task in {place} ends with an uneven division of supplies. {name} hears different explanations, and frustration grows faster than reliable information. Some people want to end the arrangement immediately; others fear losing a useful source of support. At {supportPlace}, there is room to clarify expectations, repair a limited agreement, or establish firmer boundaries.',
    context: 'Trust is strengthened by clear expectations, accountability, and boundaries; repairing cooperation need not require ignoring unfair treatment or granting unlimited access to resources.',
    shock: { relationships: -6, community: -3, resilience: -3 },
    tags: ['SDG 10', 'SDG 16', 'SDG 17'],
    choices: [
      {
        title: 'Clarify the agreement',
        description: 'Spend working time hearing each account and naming specific obligations.',
        effects: { resources: -4, relationships: 8, community: 5, education: 2 },
        flags: ['organized'],
        legacy: { care: 3, knowledge: 3, community: 5, nature: 0, courage: 3 },
        people: 5,
        outcome: 'You separate what is known from what is suspected and ask for concrete commitments. Conversation costs time without guaranteeing reconciliation. A clearer agreement makes future cooperation easier to evaluate instead of requiring everyone to simply trust harder.'
      },
      {
        title: 'Try a smaller partnership',
        description: 'Commit fewer supplies and review results before renewing wider cooperation.',
        effects: { resources: -3, safety: 4, relationships: 5, resilience: 4 },
        flags: ['network'],
        legacy: { care: 2, knowledge: 3, community: 3, nature: 0, courage: 2 },
        people: 3,
        outcome: 'A limited task lets people demonstrate reliability without risking all remaining supplies. The smaller arrangement cannot meet every need. It offers a cautious way to test repair while keeping the option to stop if promises are not kept.'
      },
      {
        title: 'Set a firm boundary',
        description: 'Leave the disputed arrangement and accept fewer immediate material benefits.',
        effects: { relationships: -3, resources: -2, safety: 7, resilience: 6 },
        flags: [],
        legacy: { care: 2, knowledge: 2, community: 0, nature: 0, courage: 3 },
        people: 1,
        outcome: 'You step away from an arrangement that no longer feels dependable. Losing benefits and closeness is difficult, but boundaries can protect recovery. You need not reconcile immediately to deserve support from other people or retain future choices.'
      }
    ]
  },
  {
    id: 'market',
    kind: 'livelihood',
    title: 'An Uncertain Exchange',
    scene: 'At a place of exchange in {place}, the return for familiar work has fallen while essentials cost more. {name} cannot solve the imbalance alone. Traders and households compare alternatives: pooling purchases, trying a different offering, or reducing commitments. The pressure affects people with thin reserves most sharply, even when they have worked carefully and consistently.',
    context: 'Livelihood shocks can arise from changing conditions beyond individual control; flexible commitments and fair cooperation help protect essentials without promising constant growth.',
    shock: { resources: -8, resilience: -4 },
    tags: ['SDG 1', 'SDG 8', 'SDG 10'],
    choices: [
      {
        title: 'Pool essential purchases',
        description: 'Contribute supplies to a small group purchasing only agreed essentials.',
        effects: { resources: -4, community: 7, relationships: 4, safety: 3 },
        flags: ['organized', 'network'],
        legacy: { care: 3, knowledge: 2, community: 5, nature: 1, courage: 2 },
        people: 6,
        outcome: 'Pooling helps reduce repeated effort and protect access to essentials. Contributions follow capacity rather than equal payment. The arrangement needs clear accounting and costs you supplies now, so the group begins small instead of promising unlimited relief.',
        delayed: { after: 2, effects: { resources: 5, community: 2 }, text: 'The purchasing group avoids some repeated costs, modestly easing pressure on household reserves.' }
      },
      {
        title: 'Test a different offering',
        description: 'Spend a limited reserve testing demand before committing more materials.',
        effects: { resources: -6, education: 8, resilience: 4, relationships: 2 },
        flags: ['mentor'],
        legacy: { care: 1, knowledge: 5, community: 1, nature: 1, courage: 3 },
        people: 2,
        outcome: 'You try a small variation and ask what people actually need. The test costs supplies and may not earn more. Learning from a limited attempt can be useful without turning a difficult market into a judgment of your talent.'
      },
      {
        title: 'Protect essential commitments',
        description: 'Forgo uncertain earnings and simplify expenses while preserving meals and rest.',
        effects: { resources: -3, resilience: 7, health: 5, safety: 2 },
        flags: ['rested'],
        legacy: { care: 3, knowledge: 2, community: 0, nature: 1, courage: 1 },
        people: 2,
        outcome: 'You narrow commitments instead of risking more on uncertain returns. The choice cannot solve scarcity, but it preserves meals and recovery time. Protecting a smaller, workable routine is legitimate when expanding would leave you dangerously exposed.'
      }
    ]
  },
  {
    id: 'illness',
    kind: 'health',
    title: 'A Need for Rest',
    scene: '{name} feels unwell and ordinary tasks become tiring. The cause is uncertain, and nobody can promise a quick recovery. With {family}, {name} considers rest, clean water, nourishing food, and help from a trusted local caregiver where available. Continuing every obligation would protect earnings briefly, but could leave less strength for recovery and careful decisions.',
    context: 'Illness is not evidence of weak character; rest, safe essentials, and appropriate available care can support recovery, while outcomes remain uncertain.',
    shock: { health: -9, resilience: -4, resources: -2 },
    tags: ['SDG 3', 'SDG 6'],
    choices: [
      {
        title: 'Rest with shared support',
        description: 'Accept lost earnings and request help with water, food, and tasks.',
        effects: { resources: -6, health: 10, resilience: 5, relationships: 3 },
        flags: ['rested', 'network'],
        legacy: { care: 4, knowledge: 1, community: 2, nature: 0, courage: 2 },
        people: 3,
        outcome: 'You reduce demands and ask for practical support rather than trying to prove endurance. Safe essentials and rest help your condition stabilize in this fictional scene. They are supportive measures, not a promise that every illness resolves the same way.'
      },
      {
        title: 'Seek available guidance',
        description: 'Spend reserves seeking trusted care while maintaining rest and safe essentials.',
        effects: { resources: -8, health: 9, safety: 4, education: 3 },
        flags: ['network'],
        legacy: { care: 3, knowledge: 4, community: 1, nature: 0, courage: 3 },
        people: 2,
        outcome: 'You seek guidance appropriate to the support available, without assuming any caregiver can remove all uncertainty. The expense reduces reserves. Discussing concerns and protecting rest helps you make informed choices rather than relying on a confident promise.'
      },
      {
        title: 'Keep only light tasks',
        description: 'Reduce work to manageable essentials and arrange regular supportive check-ins.',
        effects: { resources: -3, health: 6, resilience: 6, relationships: 2 },
        flags: ['rested'],
        legacy: { care: 2, knowledge: 2, community: 1, nature: 0, courage: 1 },
        people: 2,
        outcome: 'You keep a few necessary tasks while arranging help if your condition changes. Recovery remains uneven, and heavier work waits. A limited routine can balance immediate needs with rest when stopping everything is not financially possible.',
        delayed: { after: 2, effects: { health: 4, resilience: 2 }, text: 'Reduced strain and supportive check-ins help restore some capacity; recovery does not require making up every missed task.' }
      }
    ]
  },
  {
    id: 'repair',
    kind: 'recovery',
    title: 'Mending What Still Serves',
    scene: 'A useful household item breaks just as {name} needs it for everyday work. Replacing it would draw heavily on reserves, while a poor repair might be unsafe. At {learningPlace}, someone offers to inspect it together. The choice is not simply between saving and spending: time, reliability, shared tools, and avoidable waste all matter.',
    context: 'Repair can conserve resources and reduce waste when safety is respected; learning limits and sharing tools are as important as preserving an object.',
    shock: { resources: -5, safety: -2 },
    tags: ['SDG 8', 'SDG 12'],
    choices: [
      {
        title: 'Repair with experienced help',
        description: 'Spend materials learning a careful repair and checking its safe use.',
        effects: { resources: -5, education: 8, safety: 6, relationships: 2 },
        flags: ['mentor'],
        legacy: { care: 1, knowledge: 5, community: 2, nature: 4, courage: 2 },
        people: 3,
        outcome: 'An experienced helper explains what can be repaired and what should not be trusted. You invest time and materials rather than treating reuse as automatically safe. The lesson strengthens future judgment as well as preserving something useful.',
        delayed: { after: 2, effects: { resources: 5, education: 2 }, text: 'A sound repair lasts through more ordinary use, reducing the need for an immediate replacement.' }
      },
      {
        title: 'Arrange a shared replacement',
        description: 'Contribute reserves to a dependable shared item with agreed access.',
        effects: { resources: -7, safety: 7, community: 5, relationships: 3 },
        flags: ['organized', 'network'],
        legacy: { care: 2, knowledge: 2, community: 5, nature: 3, courage: 1 },
        people: 5,
        outcome: 'Shared ownership spreads the cost, but access must be agreed rather than assumed. You give up some convenience and savings for a more dependable option. Cooperation works better when maintenance and responsibility are included from the beginning.'
      },
      {
        title: 'Use a simpler substitute',
        description: 'Accept slower work while choosing an available option with fewer risks.',
        effects: { resources: -3, safety: 6, resilience: 4, education: 2 },
        flags: [],
        legacy: { care: 1, knowledge: 3, community: 0, nature: 2, courage: 1 },
        people: 1,
        outcome: 'A simpler substitute lowers your output but avoids depending on a doubtful repair. Choosing reliability is not wasteful caution. You retain room to learn or replace the item later without making today’s work a test of bravery.'
      }
    ]
  },
  {
    id: 'friendship',
    kind: 'connection',
    title: 'An Invitation to Belong',
    scene: 'A neighbor invites {name} to spend time with a small gathering in {place}. Recent obligations have made friendships harder to maintain, and joining would cost an evening of useful work. There is also a quieter offer to meet one person later. Connection need not mean a large gathering, constant availability, or sharing more than feels comfortable.',
    context: 'Supportive relationships can strengthen coping and belonging, but connection is most sustainable when people respect different needs for privacy, time, and rest.',
    shock: {},
    tags: ['SDG 3', 'SDG 11'],
    choices: [
      {
        title: 'Join the gathering',
        description: 'Bring a small contribution and spend working time getting acquainted.',
        effects: { resources: -4, relationships: 8, community: 5, resilience: 3 },
        flags: ['network'],
        legacy: { care: 2, knowledge: 1, community: 4, nature: 0, courage: 2 },
        people: 6,
        outcome: 'You discover familiar concerns among people you barely knew. A shared evening does not create instant trust, and lost work time matters. It opens the possibility of support that can grow through small, dependable exchanges.'
      },
      {
        title: 'Choose a quiet visit',
        description: 'Offer modest supplies and meet one trusted person at your pace.',
        effects: { resources: -2, relationships: 6, resilience: 6, health: 2 },
        flags: ['network', 'rested'],
        legacy: { care: 3, knowledge: 1, community: 1, nature: 0, courage: 1 },
        people: 2,
        outcome: 'A quieter meeting leaves room for listening without the demands of a crowd. You spend a little and protect your energy. One dependable relationship can matter deeply; resilience does not require being sociable in a particular way.'
      },
      {
        title: 'Offer a useful exchange',
        description: 'Spend materials teaching a small skill while welcoming reciprocal practical help.',
        effects: { resources: -5, education: 4, relationships: 7, community: 4 },
        flags: ['mentor', 'network'],
        legacy: { care: 2, knowledge: 4, community: 3, nature: 1, courage: 1 },
        people: 3,
        outcome: 'A practical exchange creates a comfortable starting point for connection. You share a skill without making friendship conditional on repayment. Materials are the immediate cost, while reciprocity allows support to develop without placing every need on one person.'
      }
    ]
  },
  {
    id: 'future',
    kind: 'continuity',
    title: 'Provision for Those Who Follow',
    scene: 'A younger learner asks {name} what should be kept for the next season of life. The question reaches beyond possessions to skills, relationships, and the condition of {nature}. Present needs still press on the household. With {family}, {name} considers a modest contribution that could endure without requiring anyone to sacrifice every comfort today.',
    context: 'Longer term resilience links present needs with shared knowledge, dependable reserves, and living systems; small sustained contributions may be more workable than grand promises.',
    shock: {},
    tags: ['SDG 4', 'SDG 11', 'SDG 15'],
    choices: [
      {
        title: 'Pass on practical knowledge',
        description: 'Give earning time to teaching adaptable skills and honest limits.',
        effects: { resources: -5, education: 7, relationships: 6, community: 3 },
        flags: ['mentor', 'culture'],
        legacy: { care: 3, knowledge: 8, community: 4, nature: 1, courage: 2 },
        people: 5,
        outcome: 'You teach both a skill and the questions that help someone adapt it. Lost earnings limit today’s options. The learner gains permission to revise inherited knowledge, so continuity becomes a resource rather than an obligation to repeat everything unchanged.'
      },
      {
        title: 'Leave a shared reserve',
        description: 'Set aside supplies with clear, fair conditions for their later use.',
        effects: { resources: -8, safety: 6, community: 6, resilience: 3 },
        flags: ['prepared', 'organized'],
        legacy: { care: 5, knowledge: 2, community: 6, nature: 1, courage: 1 },
        people: 6,
        outcome: 'The reserve is smaller than you hoped, but people know when and how it may be used. Clear access matters as much as quantity. You keep enough for current essentials instead of treating self-denial as the measure of generosity.',
        delayed: { after: 2, effects: { safety: 4, community: 3 }, text: 'The agreed reserve provides a modest buffer for a later need, with access guided by the original shared conditions.' }
      },
      {
        title: 'Tend a living inheritance',
        description: 'Invest resources in caring for a small part of the local ecosystem.',
        effects: { resources: -7, health: 4, education: 4, community: 4 },
        flags: ['ecorestored'],
        legacy: { care: 2, knowledge: 3, community: 3, nature: 8, courage: 2 },
        people: 5,
        outcome: 'You support a manageable restoration effort with people willing to continue tending it. Living systems recover on their own timescales. Your investment costs supplies now and leaves an obligation to observe, adapt, and avoid claiming benefits too soon.'
      }
    ]
  },
  {
    id: 'voices',
    kind: 'participation',
    title: 'Whose Needs Are Heard',
    scene: 'People gather at {supportPlace} to discuss a shared need in {place}. Those with spare time speak easily, while some who depend most on the decision cannot attend or find it hard to interrupt. {name} notices that silence does not mean agreement. The group could change its listening practices, invite absent perspectives, or support a smaller practical response.',
    context: 'Fair participation requires attention to access, time, and power; listening to overlooked needs can improve shared decisions without assuming every community uses identical institutions.',
    shock: { community: -3, relationships: -2 },
    tags: ['SDG 10', 'SDG 16', 'SDG 17'],
    choices: [
      {
        title: 'Make space to listen',
        description: 'Spend time arranging shorter turns and accessible ways to share concerns.',
        effects: { resources: -4, community: 8, relationships: 5, education: 3 },
        flags: ['organized'],
        legacy: { care: 4, knowledge: 3, community: 6, nature: 0, courage: 3 },
        people: 8,
        outcome: 'The gathering changes its pace so more people can contribute without competing to interrupt. Listening takes time, and disagreement remains. Better access helps the group understand needs rather than mistaking the loudest account for everyone’s experience.'
      },
      {
        title: 'Consult absent neighbors',
        description: 'Use supplies visiting people privately and ask permission to convey concerns.',
        effects: { resources: -6, relationships: 7, community: 6, education: 3 },
        flags: ['network'],
        legacy: { care: 5, knowledge: 3, community: 5, nature: 0, courage: 2 },
        people: 6,
        outcome: 'Private conversations reveal constraints the gathering had missed. You ask what may be shared and avoid claiming to speak for everyone. The visits cost resources but make participation possible for people who cannot safely or comfortably attend.',
        delayed: { after: 2, effects: { community: 4, safety: 2 }, text: 'A later shared arrangement includes an overlooked need, making access more workable for several households.' }
      },
      {
        title: 'Support one practical need',
        description: 'Contribute a limited reserve without taking on an exhausting public role.',
        effects: { resources: -4, resilience: 5, community: 4, safety: 4 },
        flags: [],
        legacy: { care: 4, knowledge: 1, community: 3, nature: 0, courage: 1 },
        people: 3,
        outcome: 'You meet a concrete need while declining a role you cannot sustain. A small contribution does not replace fair participation, but it still matters. Protecting your capacity can coexist with solidarity instead of being treated as selfishness.'
      }
    ]
  }
];

if(typeof module!=='undefined') module.exports=LEGACY_EVENTS;
