const { app } = require('@azure/functions');

app.http('score', {
  methods: ['POST', 'GET'],
  authLevel: 'anonymous',
  handler: async (request) => {
    let answers = [];
    if (request.method === 'POST') {
      const body = await request.json().catch(() => ({}));
      answers = Array.isArray(body.answers) ? body.answers : [];
    }
    const score = answers.reduce((sum, n) => sum + (Number(n) || 0), 0);
    let level = 'Early Stage';
    let report = 'Start with containerizing key workloads, enabling basic monitoring, and setting Azure budget alerts.';
    if (score >= 80) {
      level = 'Cloud Ready';
      report = 'Strong posture across architecture, operations, security, and cost governance—ready for production rollout.';
    } else if (score >= 45) {
      level = 'Moderately Ready';
      report = 'Good foundation; tighten RBAC least-privilege roles and automate backups before scaling.';
    }
    return {
      jsonBody: { score, level, report }
    };
  }
});

