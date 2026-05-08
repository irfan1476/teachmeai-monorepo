import React, { useMemo, useState } from 'react';

export default function AutomationWorkshopCanvas() {
  const [activeTab, setActiveTab] = useState('evolution');

  const tabs = [
    { id: 'evolution', label: 'Evolution', step: '01', flow: 'Understand the evolution of AI systems capability' },
    { id: 'need', label: 'Automation Need', step: '02', flow: 'Identify the business workflow and friction' },
    { id: 'readiness', label: 'Readiness', step: '03', flow: 'Check whether the workflow is automation-ready' },
    { id: 'types', label: 'Workflow Types', step: '04', flow: 'Classify the type of automation required' },
    { id: 'tools', label: 'Platforms & Tools', step: '05', flow: 'Map the right platforms and AI systems' },
    { id: 'matrix', label: 'Decision Matrix', step: '06', flow: 'Evaluate relevance, complexity, and fit' },
    { id: 'learning', label: 'Learning Journey', step: '07', flow: 'Understand how to progressively learn and build' },
    { id: 'paths', label: 'Learner Paths', step: '08', flow: 'Choose the right pathway based on learner profile' },
    { id: 'reflection', label: 'Reflection', step: '09', flow: 'Convert insight into action and experimentation' }
  ];

  const evolutionStages = [
    {
      title: 'Automation',
      icon: '⚙️',
      description: 'Rule-based repetitive tasks and trigger-action workflows.',
      examples: 'Email routing, reminders, spreadsheet updates',
      tools: 'Zapier, Make.com, AppSheet, Bardeen',
      maturity: 'Task-level efficiency'
    },
    {
      title: 'Workflow orchestration',
      icon: '🔗',
      description: 'Connecting systems, teams, approvals, and business processes into reliable flows.',
      examples: 'CRM → Slack → Approval → ERP',
      tools: 'n8n, Make.com, Pipedream, Windmill',
      maturity: 'Process-level coordination'
    },
    {
      title: 'AI-enhanced workflows',
      icon: '🧠',
      description: 'Embedding summarization, classification, prediction, search, and reasoning into workflows.',
      examples: 'AI ticket triage, research synthesis, document extraction',
      tools: 'ChatGPT, Claude, Gemini, NotebookLM, Perplexity',
      maturity: 'Decision support and insight'
    },
    {
      title: 'Agentic systems',
      icon: '🤖',
      description: 'AI systems capable of planning, memory, tool use, and multi-step task execution.',
      examples: 'Research agents, AI coordinators, autonomous copilots',
      tools: 'Flowise, Langflow, Dify, CrewAI Studio',
      maturity: 'Goal-directed execution'
    },
    {
      title: 'Autonomous execution environments',
      icon: '🚀',
      description: 'AI systems operating across tools, codebases, environments, and infrastructure with reduced human intervention.',
      examples: 'Autonomous engineering agents, codebase agents, environment-aware task runners',
      tools: 'OpenHands, Claw, Pythagora, Replit AI, Cursor / Claude Code',
      maturity: 'Execution-level autonomy'
    }
  ];

  const toolCards = [
    {
      title: 'Visual no-code tools',
      bestFor: 'Quick wins, business users, SaaS-to-SaaS workflows',
      examples: 'Make.com, Zapier, AppSheet, Bardeen',
      strength: 'Easy to learn, fast to prototype, good for visible workflow logic.',
      risk: 'Less control, can become expensive or messy as complexity grows.',
      stage: 'Automation / Workflow orchestration'
    },
    {
      title: 'Technical orchestration tools',
      bestFor: 'Control, self-hosting, privacy, internal systems, production workflows',
      examples: 'n8n, Activepieces, Pipedream, Windmill',
      strength: 'Strong extensibility, better for serious automation and internal integrations.',
      risk: 'Higher learning curve and more technical setup.',
      stage: 'Workflow orchestration'
    },
    {
      title: 'AI-chain / agent tools',
      bestFor: 'RAG, chatbots, AI reasoning, knowledge workflows',
      examples: 'Flowise, Langflow, Dify, CrewAI Studio, OpenHands / Claw',
      strength: 'Strong AI focus and useful for prototyping AI behaviour, agent reasoning, and autonomous workflows quickly.',
      risk: 'Usually not enough by themselves for full workflow automation.',
      stage: 'Agentic systems'
    },
    {
      title: 'AI app builders & rapid prototyping',
      bestFor: 'Fast AI product prototyping, internal tools, MVPs, learner experimentation',
      examples: 'Lovable, v0.dev, Replit AI, Bolt.new, Retool AI, Pythagora',
      strength: 'Lets learners go from prompt → working app or prototype extremely quickly using AI-assisted generation.',
      risk: 'Can hide architectural complexity and create shallow understanding if not connected to workflow thinking.',
      stage: 'AI-enhanced workflows / Autonomous execution'
    },
    {
      title: 'Enterprise AI platforms',
      bestFor: 'Governance, scale, internal cloud integration, enterprise deployment',
      examples: 'AWS Bedrock, Vertex AI, Azure AI Foundry, Databricks Mosaic AI',
      strength: 'Enterprise readiness, security, model management, cloud integration.',
      risk: 'More complex and less beginner-friendly.',
      stage: 'Enterprise-scale agentic systems'
    },
    {
      title: 'Research assistants',
      bestFor: 'Research, synthesis, document understanding, fast insight generation',
      examples: 'Perplexity, NotebookLM, ChatGPT, Claude, Gemini, Pi.dev',
      strength: 'Immediate usefulness and very high executive relevance.',
      risk: 'Assistive tools, not full automation platforms.',
      stage: 'AI-enhanced workflows'
    },
    {
      title: 'Local AI & private model tools',
      bestFor: 'Privacy-aware experimentation, local AI workflows, offline AI systems',
      examples: 'Ollama, LM Studio, Open WebUI, AnythingLLM',
      strength: 'Enables low-cost and private AI experimentation using local models.',
      risk: 'Requires stronger hardware understanding and local setup management.',
      stage: 'Private AI infrastructure'
    }
  ];

  const readiness = [
    'The process happens frequently',
    'The process is clearly defined',
    'Inputs are available digitally',
    'Outputs are measurable',
    'Errors are costly',
    'The process crosses multiple tools or teams',
    'Data access is possible',
    'Stakeholders are willing to change the workflow',
    'Governance / approvals are manageable',
    'There is enough volume to justify automation'
  ];

  const workflowTypes = [
    {
      title: 'Rules-based task',
      question: 'Is the logic predictable and repetitive?',
      answer: 'Use simple automation first. Do not over-engineer with agents.',
      example: 'When a form is submitted, send a confirmation email and update a sheet.'
    },
    {
      title: 'Cross-system workflow',
      question: 'Does it involve multiple apps, handoffs, and approvals?',
      answer: 'Use workflow orchestration platforms.',
      example: 'Lead captured → enriched → scored → routed → notified.'
    },
    {
      title: 'Knowledge / document flow',
      question: 'Does it involve PDFs, emails, tickets, chats, or other unstructured content?',
      answer: 'Add an AI layer for summarization, extraction, retrieval, or classification.',
      example: 'Upload policy documents and generate grounded responses.'
    },
    {
      title: 'Decision-support workflow',
      question: 'Does the workflow need prioritization, recommendation, or judgment?',
      answer: 'Use AI-enhanced workflows with human review.',
      example: 'Classify urgent customer issues and recommend next action.'
    },
    {
      title: 'Agentic workflow',
      question: 'Does the task require planning, tool selection, memory, and multi-step execution?',
      answer: 'Explore agentic systems carefully with guardrails.',
      example: 'Research a market, compare competitors, generate summary, and create a task list.'
    }
  ];

  const relevance = [
    'Does this solve a real workflow problem I actually have?',
    'Does it fit my current skill level and available time?',
    'Does it match the kind of automation I need: simple workflow, orchestration, AI, or agentic?',
    'Can it connect to the systems I already use?',
    'Can I show value in 2–4 weeks?'
  ];

  const learningStages = [
    {
      stage: 'Stage 1',
      title: 'Learn through one small use case',
      body: 'Choose one real workflow such as lead routing, ticket summarization, meeting notes, competitor updates, or approvals.'
    },
    {
      stage: 'Stage 2',
      title: 'Understand the architecture',
      body: 'What triggered it? What data came in? Where was AI used? What system executed the action?'
    },
    {
      stage: 'Stage 3',
      title: 'Build variants',
      body: 'Add human review, fallback logic, RAG, notifications, or approval loops.'
    },
    {
      stage: 'Stage 4',
      title: 'Evaluate production relevance',
      body: 'Is it reliable, auditable, monitorable, safe, and worth scaling?'
    }
  ];

  const learnerPaths = [
    {
      title: 'Business user / executive',
      points: [
        'Start with Perplexity, ChatGPT, NotebookLM, and Make.com',
        'Focus on research, document workflows, and simple automations',
        'Avoid deep architecture too early'
      ]
    },
    {
      title: 'Tech-savvy operator / analyst',
      points: [
        'Start with Make.com or n8n',
        'Then move into Flowise or Langflow',
        'Learn integrations, APIs, AI steps, and document pipelines'
      ]
    },
    {
      title: 'IT / architecture / enterprise learner',
      points: [
        'Start with n8n and privacy-aware setups',
        'Then explore Bedrock, Vertex, or Azure',
        'Focus on governance, deployment, and enterprise integration patterns'
      ]
    }
  ];

  const matrixRows = [
    'Ease of learning',
    'Fit for my use case',
    'Integration with current systems',
    'AI capability needed',
    'Privacy / governance fit',
    'Scalability',
    'Cost viability',
    'Likelihood I can implement something useful in 30 days'
  ];

  const activeTabData = useMemo(() => {
    return tabs.find((tab) => tab.id === activeTab) || tabs[0];
  }, [activeTab]);

  const SelfCheck = () => {
    const checks = [
      { label: 'Tabs configured', pass: tabs.length === 9 },
      { label: 'Evolution stages configured', pass: evolutionStages.length === 5 },
      { label: 'Tool categories configured', pass: toolCards.length >= 7 },
      { label: 'Default tab exists', pass: tabs.some((tab) => tab.id === activeTab) }
    ];

    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="text-sm font-semibold text-slate-900 mb-3">Canvas self-check</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {checks.map((check) => (
            <div
              key={check.label}
              className={`rounded-2xl border px-4 py-3 text-sm ${
                check.pass
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-red-200 bg-red-50 text-red-800'
              }`}
            >
              {check.pass ? '✓' : '✕'} {check.label}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const Section = ({ title, subtitle, children }) => (
    <section className="rounded-[2rem] border border-slate-200 bg-white shadow-sm p-6 md:p-8">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-slate-950 text-white text-sm font-bold shadow-sm">
            {activeTabData.step}
          </div>
          <div>
            <div className="text-sm font-medium text-slate-500">{activeTabData.label}</div>
            <div className="text-xs text-slate-400 leading-relaxed">{activeTabData.flow}</div>
          </div>
        </div>
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-slate-900">{title}</h2>
        {subtitle ? <p className="mt-3 text-slate-600 text-base md:text-lg leading-relaxed">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );

  const Card = ({ children, className = '' }) => (
    <div className={`rounded-2xl border border-slate-200 bg-slate-50 p-5 ${className}`}>{children}</div>
  );

  const CheckboxRow = ({ children }) => (
    <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
      <div className="mt-1 h-4 w-4 shrink-0 rounded border border-slate-400 bg-white" />
      <div className="text-slate-700 leading-relaxed">{children}</div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'evolution':
        return (
          <Section
            title="The Evolution of Automation Understanding"
            subtitle="Learners should understand automation as a progression of capability — from simple repetitive tasks to autonomous AI execution environments."
          >
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-5 md:p-7 overflow-hidden">
              <div className="relative">
                <div className="hidden xl:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-slate-300 via-slate-400 to-slate-500 rounded-full" />
                <div className="grid lg:grid-cols-2 xl:grid-cols-5 gap-5 relative z-10">
                  {evolutionStages.map((item, index) => (
                    <div
                      key={item.title}
                      className="relative rounded-3xl border border-slate-200 bg-white/95 p-6 min-h-[360px] shadow-sm hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-slate-950 text-white flex items-center justify-center text-3xl shadow-lg">
                          {item.icon}
                        </div>
                        <div className="text-sm font-semibold text-slate-400">0{index + 1}</div>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 leading-tight mb-4">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed mb-5 text-sm md:text-base">{item.description}</p>
                      <div className="space-y-3">
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                          <div className="text-xs uppercase tracking-wide text-slate-500 mb-1">Typical examples</div>
                          <div className="text-sm text-slate-700 leading-relaxed">{item.examples}</div>
                        </div>
                        <div className="rounded-2xl border border-slate-200 bg-white p-4">
                          <div className="text-xs uppercase tracking-wide text-slate-500 mb-1">Common tools</div>
                          <div className="text-sm text-slate-700 leading-relaxed">{item.tools}</div>
                        </div>
                        <div className="rounded-2xl bg-slate-950 text-white p-4">
                          <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">Maturity</div>
                          <div className="text-sm leading-relaxed">{item.maturity}</div>
                        </div>
                      </div>
                      {index < evolutionStages.length - 1 && (
                        <div className="hidden xl:flex absolute -right-7 top-24 w-14 h-14 rounded-full bg-white border border-slate-200 shadow-lg items-center justify-center text-slate-500 text-2xl z-20">
                          →
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Section>
        );

      case 'need':
        return (
          <Section title="Clarify the Automation Need" subtitle="Start with the business problem. Do not start with the tool.">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <h3 className="text-xl font-semibold mb-4">A. Opportunity framing</h3>
                <div className="space-y-3">
                  {[
                    'Process / workflow',
                    'Team / function',
                    'Current objective',
                    'Current pain point',
                    'Current tools already in use',
                    'Desired outcome: speed, cost, quality, visibility, experience, or new capability'
                  ].map((item) => (
                    <CheckboxRow key={item}>{item}</CheckboxRow>
                  ))}
                </div>
              </Card>
              <Card>
                <h3 className="text-xl font-semibold mb-4">B. Classify the problem type</h3>
                <div className="space-y-3">
                  {[
                    'Repetitive task automation',
                    'Workflow orchestration across apps',
                    'Knowledge / document automation',
                    'AI-assisted decision support',
                    'Agentic / multi-step autonomous work'
                  ].map((item) => (
                    <CheckboxRow key={item}>{item}</CheckboxRow>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl bg-white border border-slate-200 p-4">
                  <div className="font-semibold mb-2">Prompt for learners</div>
                  <p className="text-slate-700">What exactly is broken, delayed, duplicated, inconsistent, or overly manual today?</p>
                </div>
              </Card>
            </div>
          </Section>
        );

      case 'readiness':
        return (
          <Section
            title="Is This a Good Automation Candidate?"
            subtitle="Many learners jump into tools before checking whether the process is stable enough to automate."
          >
            <Card>
              <h3 className="text-xl font-semibold mb-4">Automation readiness check — score each from 1 to 5</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {readiness.map((item) => (
                  <CheckboxRow key={item}>{item}</CheckboxRow>
                ))}
              </div>
              <div className="mt-6 grid md:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                  <div className="font-semibold">40–50</div>
                  <div className="text-sm">Strong automation candidate</div>
                </div>
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                  <div className="font-semibold">30–39</div>
                  <div className="text-sm">Possible, but scope carefully</div>
                </div>
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-900">
                  <div className="font-semibold">Below 30</div>
                  <div className="text-sm">Fix the process before automating</div>
                </div>
              </div>
            </Card>
          </Section>
        );

      case 'types':
        return (
          <Section
            title="Decide the Type of Automation Needed"
            subtitle="Not every workflow needs agents. Many needs are solved first by simple automation, then orchestration, then AI, then agents."
          >
            <div className="grid lg:grid-cols-2 gap-4">
              {workflowTypes.map((type, index) => (
                <Card key={type.title}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-slate-950 text-white flex items-center justify-center font-semibold shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">{type.title}</h3>
                      <p className="text-slate-600 mb-3"><span className="font-semibold text-slate-900">Question:</span> {type.question}</p>
                      <p className="text-slate-700 mb-3"><span className="font-semibold text-slate-900">Decision:</span> {type.answer}</p>
                      <div className="rounded-2xl bg-white border border-slate-200 p-4 text-sm text-slate-700">
                        <span className="font-semibold text-slate-900">Example:</span> {type.example}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Section>
        );

      case 'tools':
        return (
          <Section title="Tool & Platform Landscape" subtitle="Choose the category based on the problem, not on hype.">
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {toolCards.map((card) => (
                <Card key={card.title} className="h-full">
                  <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">{card.stage}</div>
                  <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                  <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    <p><span className="font-semibold text-slate-900">Best for:</span> {card.bestFor}</p>
                    <p><span className="font-semibold text-slate-900">Examples:</span> {card.examples}</p>
                    <p><span className="font-semibold text-slate-900">Strength:</span> {card.strength}</p>
                    <p><span className="font-semibold text-slate-900">Risk:</span> {card.risk}</p>
                  </div>
                </Card>
              ))}
            </div>
          </Section>
        );

      case 'matrix':
        return (
          <Section title="Tool Relevance Decision Matrix" subtitle="Use this to compare candidate tools before committing time.">
            <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-4 text-sm font-semibold text-slate-900">Question</th>
                    <th className="px-5 py-4 text-sm font-semibold text-slate-900">Low</th>
                    <th className="px-5 py-4 text-sm font-semibold text-slate-900">Medium</th>
                    <th className="px-5 py-4 text-sm font-semibold text-slate-900">High</th>
                  </tr>
                </thead>
                <tbody>
                  {matrixRows.map((row, index) => (
                    <tr key={row} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                      <td className="px-5 py-4 text-slate-700">{row}</td>
                      <td className="px-5 py-4 text-2xl text-slate-400">□</td>
                      <td className="px-5 py-4 text-2xl text-slate-400">□</td>
                      <td className="px-5 py-4 text-2xl text-slate-400">□</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-5 grid md:grid-cols-2 gap-4">
              <Card>
                <div className="font-semibold mb-2">Then ask</div>
                <ul className="space-y-2 text-slate-700">
                  <li>• Which tool is best for a quick pilot?</li>
                  <li>• Which tool is best for long-term scale?</li>
                  <li>• Which tool is too advanced for now?</li>
                  <li>• Which tool looks exciting but is not relevant today?</li>
                </ul>
              </Card>
              <Card>
                <div className="font-semibold mb-2">Relevance filter</div>
                <ul className="space-y-2 text-slate-700">
                  {relevance.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </Card>
            </div>
          </Section>
        );

      case 'learning':
        return (
          <Section title="Learning Process" subtitle="Learn through a business workflow, not through disconnected feature tours.">
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
              {learningStages.map((item, index) => (
                <Card key={item.stage} className="h-full">
                  <div className="inline-flex rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 mb-4">
                    {item.stage}
                  </div>
                  <div className="text-4xl font-bold text-slate-200 mb-2">0{index + 1}</div>
                  <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">{item.body}</p>
                </Card>
              ))}
            </div>
          </Section>
        );

      case 'paths':
        return (
          <Section title="Recommended Learning Paths" subtitle="Different learners should not all start in the same place.">
            <div className="grid lg:grid-cols-3 gap-4">
              {learnerPaths.map((path) => (
                <Card key={path.title} className="h-full">
                  <h3 className="text-xl font-semibold mb-4">{path.title}</h3>
                  <ul className="space-y-3 text-slate-700">
                    {path.points.map((point) => (
                      <li key={point}>• {point}</li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </Section>
        );

      case 'reflection':
        return (
          <Section title="Final Learner Reflection" subtitle="Use this at the end of the workshop to turn insight into action.">
            <Card>
              <div className="grid md:grid-cols-2 gap-3">
                {[
                  'What process in my work is most worth automating?',
                  'What type of automation does it require?',
                  'Which tool category is most relevant right now?',
                  'Which tool should I ignore for the moment?',
                  'What is one workflow I can prototype in the next 7 days?'
                ].map((item) => (
                  <CheckboxRow key={item}>{item}</CheckboxRow>
                ))}
              </div>
            </Card>
            <div className="mt-6">
              <SelfCheck />
            </div>
          </Section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="max-w-[1700px] mx-auto px-4 py-6 md:px-8 md:py-8">
        <div className="grid lg:grid-cols-[180px_1fr] gap-5 items-start">
          <aside className="sticky top-6 rounded-[2rem] bg-slate-950 text-white p-5 border border-slate-800 shadow-2xl h-fit overflow-hidden">
            <div className="mb-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white flex items-center justify-center text-lg font-bold shadow-xl mb-4 border border-cyan-300/30">
                TM
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-cyan-400 mb-1 font-semibold">
                teachmeai.in
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
                AI Systems Canvas
              </div>
            </div>

            <nav className="space-y-2" aria-label="Workshop sections">
              {tabs.map((tab, index) => (
                <div key={tab.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left rounded-xl px-3 py-3 transition-all duration-200 border ${
                      activeTab === tab.id
                        ? 'bg-white text-slate-950 border-white shadow-lg'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`text-[10px] font-bold tracking-[0.2em] mt-0.5 ${
                        activeTab === tab.id ? 'text-slate-500' : 'text-slate-600'
                      }`}>
                        {tab.step}
                      </div>
                      <div>
                        <div className="text-sm font-medium leading-tight">{tab.label}</div>
                        <div className={`text-[11px] leading-relaxed mt-1 ${
                          activeTab === tab.id ? 'text-slate-500' : 'text-slate-500'
                        }`}>
                          {tab.flow}
                        </div>
                      </div>
                    </div>
                  </button>

                  {index < tabs.length - 1 && (
                    <div className="flex justify-center py-1">
                      <div className="w-px h-3 bg-slate-700 rounded-full"></div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="mt-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-3 shadow-inner">
              <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
                Principle
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Start with the workflow, business friction, and desired outcome — not the tool.
              </p>
            </div>
          </aside>

          <main className="space-y-8">
            <header className="rounded-[2rem] bg-white border border-slate-200 shadow-sm p-6 md:p-10">
              <div className="max-w-5xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-sm text-cyan-800 mb-4 font-medium shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
                  teachmeai.in • AI Systems Learning Experience
                </div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-tight">
                  Automation Decision & Learning Canvas
                </h1>
                <p className="mt-5 text-lg md:text-xl text-slate-600 leading-relaxed max-w-4xl">
                  A teachmeai.in learning experience designed to help learners understand the evolution from automation to autonomous AI systems, evaluate modern AI platforms, and build practical decision-making capability around what to automate, what to learn, and what to ignore.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {[
                    'Automation Systems',
                    'Agentic AI',
                    'Workflow Orchestration',
                    'AI Strategy',
                    'Hands-on Learning'
                  ].map((tag) => (
                    <div
                      key={tag}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 overflow-hidden">
                <div className="flex items-center justify-between gap-4 flex-wrap mb-5">
                  <div>
                    <div className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em] mb-2">
                      Guided Learning Flow
                    </div>
                    <div className="text-xl md:text-2xl font-semibold text-slate-900">
                      How learners should progress through this workshop
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-4 gap-4 relative">
                  {[
                    {
                      step: '01',
                      title: 'Understand the automation opportunity',
                      desc: 'Identify workflow, friction, and business outcome.'
                    },
                    {
                      step: '02',
                      title: 'Identify workflow complexity',
                      desc: 'Determine whether it is rules-based, AI-assisted, or agentic.'
                    },
                    {
                      step: '03',
                      title: 'Map the right tool category',
                      desc: 'Choose orchestration, AI, enterprise, or autonomous systems.'
                    },
                    {
                      step: '04',
                      title: 'Decide what to learn first',
                      desc: 'Focus on the most relevant and implementable path.'
                    }
                  ].map((item, index) => (
                    <div key={item.step} className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-2xl bg-slate-950 text-white flex items-center justify-center text-sm font-bold">
                          {item.step}
                        </div>
                        {index < 3 && (
                          <div className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm items-center justify-center text-slate-500 z-20">
                            →
                          </div>
                        )}
                      </div>

                      <div className="text-lg font-semibold text-slate-900 leading-tight mb-3">
                        {item.title}
                      </div>

                      <div className="text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </header>

            {renderTabContent()}
          </main>
        </div>
      </div>
    </div>
  );
}

