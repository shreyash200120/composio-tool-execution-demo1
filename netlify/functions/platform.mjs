export default async (req) => {
  const body = await req.json().catch(() => ({}));
  const { action = 'logs' } = body;

  if (action === 'auth') {
    return new Response(JSON.stringify({
      ok: true,
      configs: {
        github:  { name:'GitHub',  emoji:'🐙', color:'#24292E', type:'OAuth2',   status:'connected',    scopes:['repo','pull_requests','issues'], connectedAt:'2024-03-15T10:24:00Z', lastUsed:'2m ago',   calls: 847 },
        slack:   { name:'Slack',   emoji:'💬', color:'#4A154B', type:'OAuth2',   status:'connected',    scopes:['channels:read','chat:write'],    connectedAt:'2024-03-10T08:12:00Z', lastUsed:'14m ago',  calls: 312 },
        gmail:   { name:'Gmail',   emoji:'✉',  color:'#EA4335', type:'OAuth2',   status:'connected',    scopes:['gmail.send','gmail.readonly'],   connectedAt:'2024-03-12T14:30:00Z', lastUsed:'1h ago',   calls: 128 },
        linear:  { name:'Linear',  emoji:'📌', color:'#5E6AD2', type:'API Key',  status:'connected',    scopes:['issues:write','projects:read'],  connectedAt:'2024-03-08T09:00:00Z', lastUsed:'32m ago',  calls: 241 },
        notion:  { name:'Notion',  emoji:'📄', color:'#000000', type:'OAuth2',   status:'connected',    scopes:['pages:write','databases:read'],  connectedAt:'2024-03-01T11:45:00Z', lastUsed:'3h ago',   calls: 89  },
        sentry:  { name:'Sentry',  emoji:'🔍', color:'#362D59', type:'API Key',  status:'connected',    scopes:['event:read','issue:write'],      connectedAt:'2024-02-28T16:20:00Z', lastUsed:'45m ago',  calls: 176 },
        stripe:  { name:'Stripe',  emoji:'💳', color:'#635BFF', type:'API Key',  status:'disconnected', scopes:[],                                connectedAt:null,                   lastUsed:null,       calls: 0   },
        vercel:  { name:'Vercel',  emoji:'▲',  color:'#000000', type:'OAuth2',   status:'connected',    scopes:['deployments:read','projects:w'], connectedAt:'2024-03-14T13:10:00Z', lastUsed:'6h ago',   calls: 54  },
        jira:    { name:'Jira',    emoji:'🔵', color:'#0052CC', type:'OAuth2',   status:'disconnected', scopes:[],                                connectedAt:null,                   lastUsed:null,       calls: 0   },
        hubspot: { name:'HubSpot', emoji:'🟠', color:'#FF7A59', type:'OAuth2',   status:'connected',    scopes:['contacts:read','deals:write'],   connectedAt:'2024-03-05T09:30:00Z', lastUsed:'2d ago',   calls: 23  },
        discord: { name:'Discord', emoji:'🎮', color:'#5865F2', type:'Bot Token','status':'connected',  scopes:['messages:write','guilds:read'],  connectedAt:'2024-03-11T15:00:00Z', lastUsed:'5h ago',   calls: 67  },
        figma:   { name:'Figma',   emoji:'🎨', color:'#F24E1E', type:'OAuth2',   status:'disconnected', scopes:[],                                connectedAt:null,                   lastUsed:null,       calls: 0   },
      }
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  if (action === 'logs') {
    const tools = [
      { toolkit:'github', tool:'GITHUB_CREATE_PR', agent:'Claude Agents', latency:142, result:'PR #847 created' },
      { toolkit:'slack', tool:'SLACK_SEND_MESSAGE', agent:'OpenAI Agents', latency:89, result:'Sent to #engineering' },
      { toolkit:'sentry', tool:'SENTRY_LIST_ISSUES', agent:'LangChain', latency:210, result:'2 P0 issues returned' },
      { toolkit:'linear', tool:'LINEAR_CREATE_ISSUE', agent:'Claude Agents', latency:178, result:'ENG-2841 created' },
      { toolkit:'notion', tool:'NOTION_CREATE_PAGE', agent:'OpenAI Agents', latency:234, result:'Q4 Roadmap page created' },
      { toolkit:'gmail', tool:'GMAIL_SEND_EMAIL', agent:'LangChain', latency:312, result:'Sent to team@acme.com' },
      { toolkit:'github', tool:'GITHUB_LIST_ISSUES', agent:'Claude Agents', latency:98, result:'12 issues fetched' },
      { toolkit:'sentry', tool:'SENTRY_GET_EVENT', agent:'Vercel AI', latency:156, result:'Event trace retrieved' },
      { toolkit:'slack', tool:'SLACK_LIST_CHANNELS', agent:'Claude Agents', latency:74, result:'8 channels listed' },
      { toolkit:'linear', tool:'LINEAR_LIST_ISSUES', agent:'LangChain', latency:192, result:'5 open issues returned' },
      { toolkit:'notion', tool:'NOTION_QUERY_DB', agent:'OpenAI Agents', latency:208, result:'3 rows returned' },
      { toolkit:'github', tool:'GITHUB_CREATE_ISSUE', agent:'Claude Agents', latency:131, result:'Issue #288 created' },
    ];
    const logs = tools.map((t, i) => ({
      id: `log_${i+1}`,
      ts: new Date(Date.now() - i * 420000).toISOString(),
      ...t,
      status: 200,
      sessionId: `sess_${(i*7+42).toString(36)}`,
    }));
    return new Response(JSON.stringify({ ok: true, logs, total: 1284, successRate: 98.4 }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  if (action === 'toolkits') {
    const toolkits = [
      { name:'GitHub', emoji:'🐙', color:'#24292E', category:'DevOps', tools:12, popular:true },
      { name:'Slack', emoji:'💬', color:'#4A154B', category:'Communication', tools:8, popular:true },
      { name:'Gmail', emoji:'✉', color:'#EA4335', category:'Email', tools:6, popular:true },
      { name:'Linear', emoji:'📌', color:'#5E6AD2', category:'Project Management', tools:9, popular:true },
      { name:'Notion', emoji:'📄', color:'#000000', category:'Productivity', tools:7, popular:true },
      { name:'Sentry', emoji:'🔍', color:'#362D59', category:'Monitoring', tools:6, popular:false },
      { name:'Stripe', emoji:'💳', color:'#635BFF', category:'Payments', tools:14, popular:true },
      { name:'Vercel', emoji:'▲', color:'#000000', category:'DevOps', tools:5, popular:false },
      { name:'Jira', emoji:'🔵', color:'#0052CC', category:'Project Management', tools:11, popular:true },
      { name:'HubSpot', emoji:'🟠', color:'#FF7A59', category:'CRM', tools:18, popular:false },
      { name:'Discord', emoji:'🎮', color:'#5865F2', category:'Communication', tools:7, popular:false },
      { name:'Figma', emoji:'🎨', color:'#F24E1E', category:'Design', tools:4, popular:false },
    ];
    return new Response(JSON.stringify({ ok: true, toolkits, total: 1000 }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  return new Response(JSON.stringify({ ok: false, error: 'Unknown action' }), { status: 400 });
};
export const config = { path: '/api/platform' };
