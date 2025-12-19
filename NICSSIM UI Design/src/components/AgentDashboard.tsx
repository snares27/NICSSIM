import { useState, useEffect } from "react";
import {
  Brain,
  Shield,
  Sword,
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Network,
  Eye,
  Target,
  ChevronRight,
  Bot
} from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

type AgentStatus = "active" | "idle" | "analyzing" | "executing" | "reporting";

interface AgentActivity {
  id: string;
  timestamp: Date;
  message: string;
  type: "info" | "success" | "warning" | "error";
}

interface AgentMetric {
  label: string;
  value: string;
  trend?: "up" | "down" | "stable";
}

interface Agent {
  id: string;
  name: string;
  type: string;
  icon: any;
  color: string;
  status: AgentStatus;
  activity: AgentActivity[];
  metrics: AgentMetric[];
  description: string;
}

interface AgentCommunication {
  id: string;
  from: string;
  to: string;
  message: string;
  timestamp: Date;
}

const STATUS_CONFIG = {
  active: { label: "Active", color: "bg-green-500", textColor: "text-green-500" },
  idle: { label: "Idle", color: "bg-gray-500", textColor: "text-gray-500" },
  analyzing: { label: "Analyzing", color: "bg-blue-500", textColor: "text-blue-500" },
  executing: { label: "Executing", color: "bg-orange-500", textColor: "text-orange-500" },
  reporting: { label: "Reporting", color: "bg-purple-500", textColor: "text-purple-500" },
};

export function AgentDashboard() {
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: "anomaly-detector",
      name: "Anomaly Detector",
      type: "Monitoring Agent",
      icon: Eye,
      color: "from-blue-500 to-cyan-500",
      status: "analyzing",
      description: "Continuously monitors sensor data for unusual patterns and anomalies",
      activity: [
        { id: "1", timestamp: new Date(Date.now() - 5000), message: "Scanning 47 sensor streams", type: "info" },
        { id: "2", timestamp: new Date(Date.now() - 15000), message: "Temperature variance detected in Reactor-02", type: "warning" },
        { id: "3", timestamp: new Date(Date.now() - 45000), message: "All systems nominal", type: "success" },
      ],
      metrics: [
        { label: "Sensors Monitored", value: "47", trend: "stable" },
        { label: "Anomalies Found", value: "2", trend: "down" },
        { label: "Accuracy", value: "98.7%", trend: "up" },
      ],
    },
    {
      id: "red-team",
      name: "Red Team Agent",
      type: "Attack Simulation",
      icon: Sword,
      color: "from-red-500 to-pink-500",
      status: "executing",
      description: "Autonomous attack planning and execution against ICS infrastructure",
      activity: [
        { id: "1", timestamp: new Date(Date.now() - 3000), message: "Executing DDoS attack on PLC-03", type: "info" },
        { id: "2", timestamp: new Date(Date.now() - 25000), message: "MITM attack successful on network segment B", type: "success" },
        { id: "3", timestamp: new Date(Date.now() - 60000), message: "Scanning for vulnerable Modbus endpoints", type: "info" },
      ],
      metrics: [
        { label: "Attack Vectors", value: "12", trend: "up" },
        { label: "Success Rate", value: "67%", trend: "stable" },
        { label: "Defenses Bypassed", value: "8", trend: "up" },
      ],
    },
    {
      id: "blue-team",
      name: "Blue Team Agent",
      type: "Defense & Response",
      icon: Shield,
      color: "from-emerald-500 to-teal-500",
      status: "active",
      description: "Real-time threat detection and automated defensive countermeasures",
      activity: [
        { id: "1", timestamp: new Date(Date.now() - 2000), message: "Blocked unauthorized access attempt", type: "success" },
        { id: "2", timestamp: new Date(Date.now() - 12000), message: "Deploying firewall rule update", type: "info" },
        { id: "3", timestamp: new Date(Date.now() - 30000), message: "Detected anomalous traffic pattern", type: "warning" },
      ],
      metrics: [
        { label: "Threats Blocked", value: "23", trend: "up" },
        { label: "Response Time", value: "1.2s", trend: "down" },
        { label: "Protection Level", value: "High", trend: "stable" },
      ],
    },
    {
      id: "config-optimizer",
      name: "Configuration Optimizer",
      type: "Optimization Agent",
      icon: TrendingUp,
      color: "from-violet-500 to-purple-500",
      status: "analyzing",
      description: "Analyzes and recommends optimal configuration settings",
      activity: [
        { id: "1", timestamp: new Date(Date.now() - 8000), message: "Analyzing PLC load distribution", type: "info" },
        { id: "2", timestamp: new Date(Date.now() - 20000), message: "Recommended sensor rebalancing", type: "success" },
        { id: "3", timestamp: new Date(Date.now() - 55000), message: "Performance improvement: +12%", type: "success" },
      ],
      metrics: [
        { label: "Optimizations", value: "15", trend: "up" },
        { label: "Efficiency Gain", value: "+18%", trend: "up" },
        { label: "Recommendations", value: "8", trend: "stable" },
      ],
    },
    {
      id: "scenario-tester",
      name: "Scenario Tester",
      type: "Testing Agent",
      icon: Target,
      color: "from-amber-500 to-orange-500",
      status: "idle",
      description: "Generates and executes comprehensive security test scenarios",
      activity: [
        { id: "1", timestamp: new Date(Date.now() - 120000), message: "Completed emergency shutdown test", type: "success" },
        { id: "2", timestamp: new Date(Date.now() - 180000), message: "Network isolation test passed", type: "success" },
        { id: "3", timestamp: new Date(Date.now() - 240000), message: "Awaiting next test window", type: "info" },
      ],
      metrics: [
        { label: "Tests Run", value: "34", trend: "stable" },
        { label: "Pass Rate", value: "91%", trend: "up" },
        { label: "Issues Found", value: "6", trend: "down" },
      ],
    },
    {
      id: "orchestrator",
      name: "Agent Orchestrator",
      type: "Coordination Agent",
      icon: Network,
      color: "from-indigo-500 to-blue-500",
      status: "active",
      description: "Coordinates multi-agent actions and manages agent communication",
      activity: [
        { id: "1", timestamp: new Date(Date.now() - 4000), message: "Coordinating Red-Blue team engagement", type: "info" },
        { id: "2", timestamp: new Date(Date.now() - 18000), message: "Prioritized anomaly investigation", type: "success" },
        { id: "3", timestamp: new Date(Date.now() - 35000), message: "Synchronized 6 agent tasks", type: "info" },
      ],
      metrics: [
        { label: "Active Agents", value: "6", trend: "stable" },
        { label: "Tasks Coordinated", value: "142", trend: "up" },
        { label: "Conflicts Resolved", value: "3", trend: "down" },
      ],
    },
  ]);

  const [communications, setCommunications] = useState<AgentCommunication[]>([
    { id: "1", from: "anomaly-detector", to: "orchestrator", message: "Anomaly detected in Reactor-02", timestamp: new Date(Date.now() - 15000) },
    { id: "2", from: "orchestrator", to: "blue-team", message: "Investigate Reactor-02 anomaly", timestamp: new Date(Date.now() - 12000) },
    { id: "3", from: "red-team", to: "orchestrator", message: "Attack phase 2 initiated", timestamp: new Date(Date.now() - 8000) },
    { id: "4", from: "blue-team", to: "orchestrator", message: "Countermeasure deployed", timestamp: new Date(Date.now() - 5000) },
  ]);

  // Simulate agent activity updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update agent statuses randomly
      setAgents(prev => prev.map(agent => {
        const shouldUpdate = Math.random() > 0.7;
        if (!shouldUpdate) return agent;

        const statuses: AgentStatus[] = ["active", "analyzing", "executing", "reporting", "idle"];
        const currentIndex = statuses.indexOf(agent.status);
        const newStatus = statuses[(currentIndex + 1) % statuses.length];

        // Add new activity
        const activityMessages = [
          { message: `Processing ${Math.floor(Math.random() * 100)} data points`, type: "info" as const },
          { message: `Analysis complete`, type: "success" as const },
          { message: `Detected potential issue`, type: "warning" as const },
          { message: `Optimizing parameters`, type: "info" as const },
          { message: `Executing task ${Math.floor(Math.random() * 1000)}`, type: "info" as const },
        ];

        const newActivity = {
          id: Date.now().toString(),
          timestamp: new Date(),
          ...activityMessages[Math.floor(Math.random() * activityMessages.length)],
        };

        return {
          ...agent,
          status: newStatus,
          activity: [newActivity, ...agent.activity.slice(0, 4)],
        };
      }));

      // Add new communication
      if (Math.random() > 0.6) {
        const agentIds = agents.map(a => a.id);
        const from = agentIds[Math.floor(Math.random() * agentIds.length)];
        let to = agentIds[Math.floor(Math.random() * agentIds.length)];
        while (to === from) {
          to = agentIds[Math.floor(Math.random() * agentIds.length)];
        }

        const messages = [
          "Sharing analysis results",
          "Requesting coordination",
          "Task complete",
          "Alert: Action required",
          "Data synchronized",
        ];

        setCommunications(prev => [
          {
            id: Date.now().toString(),
            from,
            to,
            message: messages[Math.floor(Math.random() * messages.length)],
            timestamp: new Date(),
          },
          ...prev.slice(0, 7),
        ]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [agents]);

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="max-w-[1800px] mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Multi-Agent AI System</h1>
              <p className="text-muted-foreground">Autonomous agents working together to secure and optimize NICSSIM</p>
            </div>
          </div>

          {/* System Stats */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            <Card className="p-4 bg-card border-border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Active Agents</div>
                  <div className="text-2xl font-bold text-foreground">
                    {agents.filter(a => a.status === "active" || a.status === "analyzing" || a.status === "executing").length}
                    <span className="text-sm text-muted-foreground ml-1">/ {agents.length}</span>
                  </div>
                </div>
                <Activity className="w-8 h-8 text-primary" />
              </div>
            </Card>

            <Card className="p-4 bg-card border-border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Communications</div>
                  <div className="text-2xl font-bold text-foreground">{communications.length}</div>
                </div>
                <Network className="w-8 h-8 text-blue-500" />
              </div>
            </Card>

            <Card className="p-4 bg-card border-border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Threats Mitigated</div>
                  <div className="text-2xl font-bold text-foreground">23</div>
                </div>
                <Shield className="w-8 h-8 text-green-500" />
              </div>
            </Card>

            <Card className="p-4 bg-card border-border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">System Efficiency</div>
                  <div className="text-2xl font-bold text-foreground">+18%</div>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-500" />
              </div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Agent Cards */}
          {agents.map((agent) => {
            const Icon = agent.icon;
            const statusConfig = STATUS_CONFIG[agent.status];

            return (
              <Card key={agent.id} className="p-6 bg-card border-border hover:shadow-lg transition-shadow">
                {/* Agent Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground text-lg">{agent.name}</div>
                      <div className="text-sm text-muted-foreground">{agent.type}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${statusConfig.color} animate-pulse`} />
                    <Badge variant="outline" className={`${statusConfig.textColor} border-current`}>
                      {statusConfig.label}
                    </Badge>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4">{agent.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {agent.metrics.map((metric, idx) => (
                    <div key={idx} className="bg-secondary/50 rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">{metric.label}</div>
                      <div className="flex items-center gap-1">
                        <div className="font-semibold text-foreground">{metric.value}</div>
                        {metric.trend === "up" && <ChevronRight className="w-3 h-3 text-green-500 rotate-[-90deg]" />}
                        {metric.trend === "down" && <ChevronRight className="w-3 h-3 text-red-500 rotate-90" />}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recent Activity */}
                <div>
                  <div className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Recent Activity
                  </div>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {agent.activity.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-2 text-sm">
                        {activity.type === "success" && <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />}
                        {activity.type === "warning" && <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />}
                        {activity.type === "info" && <Zap className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />}
                        {activity.type === "error" && <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />}
                        <div className="flex-1">
                          <div className="text-foreground">{activity.message}</div>
                          <div className="text-xs text-muted-foreground">
                            {Math.floor((Date.now() - activity.timestamp.getTime()) / 1000)}s ago
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Agent Communication Log */}
        <Card className="p-6 bg-card border-border mt-6">
          <div className="flex items-center gap-2 mb-4">
            <Network className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Agent Communication Network</h2>
          </div>

          <div className="space-y-3 max-h-64 overflow-y-auto">
            {communications.map((comm) => {
              const fromAgent = agents.find(a => a.id === comm.from);
              const toAgent = agents.find(a => a.id === comm.to);

              return (
                <div key={comm.id} className="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${fromAgent?.color} flex items-center justify-center flex-shrink-0`}>
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-foreground">
                      <span className="font-medium">{fromAgent?.name}</span>
                      <ChevronRight className="w-4 h-4 inline mx-1" />
                      <span className="font-medium">{toAgent?.name}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{comm.message}</div>
                  </div>
                  <div className="text-xs text-muted-foreground flex-shrink-0">
                    {Math.floor((Date.now() - comm.timestamp.getTime()) / 1000)}s ago
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
