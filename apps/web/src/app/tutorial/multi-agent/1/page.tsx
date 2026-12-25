"use client";

/**
 * Multi-Agent Cockpit Step 1: Install Infrastructure
 *
 * Set up ntm (Named Tmux Manager), Agent Mail, and the brenner CLI.
 *
 * @see brenner_bot-nm89 (Tutorial Path: Multi-Agent Cockpit)
 */

import { useRouter } from "next/navigation";
import * as React from "react";
import { ProTip, TutorialCodeBlock, TutorialStep, Warning } from "@/components/tutorial";
import { useTutorial } from "@/lib/tutorial-context";
import type { TroubleshootingItem, TutorialStep as TutorialStepType } from "@/lib/tutorial-types";

// ============================================================================
// Step Data
// ============================================================================

const troubleshooting: TroubleshootingItem[] = [
  {
    problem: "ntm: command not found",
    symptoms: ["Terminal shows 'command not found' after running ntm"],
    solution:
      "Make sure ntm is installed via the official installer or go install, and ~/.local/bin (or ~/go/bin) is in your PATH.",
    commands: [
      "curl -fsSL https://raw.githubusercontent.com/Dicklesworthstone/ntm/main/install.sh | bash",
      "go install github.com/Dicklesworthstone/ntm/cmd/ntm@latest",
    ],
  },
  {
    problem: "Agent Mail server won't start",
    symptoms: ["Error binding to port 8765", "Connection refused"],
    solution:
      "Check if another process is using port 8765. You can specify a different port with --port.",
    commands: ["lsof -i :8765", "# Kill the process or use a different port"],
  },
  {
    problem: "brenner CLI not found after install",
    symptoms: ["'brenner: command not found' after running install script"],
    solution: "The install script adds brenner to ~/bin. Make sure this is in your PATH.",
    commands: ['export PATH="$HOME/bin:$PATH"', "# Add to ~/.bashrc or ~/.zshrc"],
  },
];

const stepData: TutorialStepType = {
  id: "mac-1",
  pathId: "multi-agent-cockpit",
  stepNumber: 1,
  title: "Install Infrastructure & Skill",
  estimatedTime: "~15 min",
  whatYouLearn: [
    "How to orchestrate multiple terminal sessions with ntm (Named Tmux Manager)",
    "How to install the /brennerbot-with-ntm skill via jeffreys-skills.md (jsm)",
    "The Agent Mail message-passing architecture and brenner CLI",
  ],
  whatYouDo: [
    "Install ntm (Named Tmux Manager) and jsm (/brennerbot-with-ntm skill)",
    "Set up and start Agent Mail server",
    "Install and verify the brenner CLI",
  ],
  troubleshooting,
};

// ============================================================================
// Main Component
// ============================================================================

export default function MultiAgentStep1() {
  const router = useRouter();
  const tutorial = useTutorial();

  React.useEffect(() => {
    tutorial.setPath("multi-agent-cockpit", 10);
    tutorial.goToStep(0);
  }, [tutorial]);

  return (
    <TutorialStep
      step={stepData}
      totalSteps={10}
      disableBack
      onNext={() => {
        tutorial.completeAndAdvance();
        router.push("/tutorial/multi-agent/2");
      }}
    >
      <section className="space-y-8">
        {/* Introduction */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-accent/5 border border-primary/20">
          <h2 className="text-xl font-semibold mb-4">The Multi-Agent Stack</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Running AI research agents in parallel requires a high-velocity coordination stack.
            You&apos;ll set up:
          </p>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center size-6 rounded-full bg-primary/15 text-primary text-xs font-bold shrink-0 mt-0.5">
                1
              </span>
              <span>
                <strong className="text-foreground">ntm + /brennerbot-with-ntm</strong> — Named Tmux
                Manager (`Dicklesworthstone/ntm`) for multi-agent pane spawning, YAML pipelines, and
                robot-mode monitoring, paired with the `/brennerbot-with-ntm` skill via{" "}
                <code className="font-mono text-foreground">jsm</code>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center size-6 rounded-full bg-primary/15 text-primary text-xs font-bold shrink-0 mt-0.5">
                2
              </span>
              <span>
                <strong className="text-foreground">Agent Mail</strong> — Message-passing server for
                durable thread coordination and inbox/outbox management
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex items-center justify-center size-6 rounded-full bg-primary/15 text-primary text-xs font-bold shrink-0 mt-0.5">
                3
              </span>
              <span>
                <strong className="text-foreground">brenner CLI</strong> — Corpus search, excerpt
                building, session compilation, and 7-dimension scoring
              </span>
            </li>
          </ul>
        </div>

        {/* ntm + jsm Installation */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <span className="flex items-center justify-center size-7 rounded-lg bg-primary/15 text-primary text-sm font-bold">
              1
            </span>
            Install ntm &amp; the /brennerbot-with-ntm Skill
          </h2>
          <p className="text-sm text-muted-foreground">
            <strong>ntm</strong> (Named Tmux Manager) is a Go-based multi-agent control plane that
            spawns Claude Code (<code className="font-mono">--cc</code>), Codex CLI (
            <code className="font-mono">--cod</code>), Gemini CLI (
            <code className="font-mono">--gmi</code>), and Antigravity (
            <code className="font-mono">--agy</code>) panes, executes declarative YAML pipelines,
            and exposes <code className="font-mono">--robot-*</code> telemetry flags.
          </p>

          <div className="p-4 rounded-xl border border-border bg-card/50 space-y-3">
            <p className="text-sm font-medium">Install ntm (One-liner or Go toolchain):</p>
            <TutorialCodeBlock
              code={`# Install ntm via official release installer
curl -fsSL https://raw.githubusercontent.com/Dicklesworthstone/ntm/main/install.sh | bash

# Or build from source with Go:
go install github.com/Dicklesworthstone/ntm/cmd/ntm@latest`}
              language="bash"
              title="Terminal"
            />
          </div>

          <div className="p-4 rounded-xl border border-primary/25 bg-primary/[0.03] space-y-3">
            <p className="text-sm font-medium">
              Install <code className="font-mono text-primary">/brennerbot-with-ntm</code> via{" "}
              <code className="font-mono text-primary">jeffreys-skills.md (jsm)</code>:
            </p>
            <TutorialCodeBlock
              code={`# Install the jsm skill manager and sign in with your subscription
curl -fsSL https://jeffreys-skills.md/install.sh | bash
jsm login

# Install the /brennerbot-with-ntm skill into Claude Code & Codex CLI
jsm install brennerbot-with-ntm`}
              language="bash"
              title="Terminal"
            />
            <p className="text-xs text-muted-foreground">
              This equips your orchestrator agent with the 10-phase Brenner Loop, 15+1 cognitive
              operators, 6 execution modes, and 6 ready-to-run NTM YAML pipelines. The skill needs a
              paid subscription;{" "}
              <a
                href="https://jeffreys-skills.md/skills/brennerbot-with-ntm"
                target="_blank"
                rel="noopener"
                className="text-primary hover:underline"
              >
                see what it contains
              </a>
              . Without it, use Option A when you launch the session in step 5.
            </p>
          </div>

          <p className="text-sm text-muted-foreground">Verify installation:</p>
          <TutorialCodeBlock
            code={`ntm --version
ntm --robot-terse`}
            language="bash"
            title="Terminal"
          />
        </div>

        {/* Agent Mail Installation */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <span className="flex items-center justify-center size-7 rounded-lg bg-primary/15 text-primary text-sm font-bold">
              2
            </span>
            Set Up Agent Mail
          </h2>
          <p className="text-sm text-muted-foreground">
            Agent Mail is the coordination bus. Agents post messages to threads, read their inbox,
            and acknowledge receipt. This enables asynchronous collaboration.
          </p>

          <TutorialCodeBlock
            code={`# Clone the Agent Mail repository
git clone https://github.com/Dicklesworthstone/mcp_agent_mail.git
cd mcp_agent_mail

# Start the server with token auth
bash scripts/run_server_with_token.sh`}
            language="bash"
            title="Terminal"
          />

          <p className="text-sm text-muted-foreground">
            In a <strong>new terminal</strong>, verify the server is running:
          </p>
          <TutorialCodeBlock
            code={`curl http://127.0.0.1:8765/health
# Expected: {"status":"ok",...}`}
            language="bash"
            title="Terminal"
          />

          <ProTip>
            Keep Agent Mail running in its own terminal tab. You can also run it as a background
            service or use tmux to keep it alive. The server persists messages to disk, so
            restarting is safe.
          </ProTip>
        </div>

        {/* brenner CLI Installation */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <span className="flex items-center justify-center size-7 rounded-lg bg-primary/15 text-primary text-sm font-bold">
              3
            </span>
            Install the brenner CLI
          </h2>
          <p className="text-sm text-muted-foreground">
            The brenner CLI manages research sessions, compiles artifacts from agent deltas, and
            provides utilities for corpus search and excerpt building.
          </p>

          <TutorialCodeBlock
            code={`# Clone the BrennerBot repository
git clone https://github.com/Dicklesworthstone/brenner_bot.git
cd brenner_bot

# Run the installer (or compile with bun build --compile ./brenner.ts --outfile brenner)
./install.sh`}
            language="bash"
            title="Terminal"
          />

          <p className="text-sm text-muted-foreground">Verify installation:</p>
          <TutorialCodeBlock
            code={`brenner --version
brenner doctor`}
            language="bash"
            title="Terminal"
          />

          <div className="p-4 rounded-xl border border-border bg-card/50">
            <p className="text-sm font-medium mb-2">
              What <code>brenner doctor</code> checks:
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>✓ Corpus file exists and is readable</li>
              <li>✓ Dependencies are installed</li>
              <li>✓ Configuration is valid</li>
              <li>✓ Agent Mail is reachable (if configured)</li>
            </ul>
          </div>
        </div>

        {/* Verification */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <span className="flex items-center justify-center size-7 rounded-lg bg-[oklch(0.72_0.19_145/0.15)] text-[oklch(0.72_0.19_145)] text-sm font-bold">
              ✓
            </span>
            Verify Everything
          </h2>
          <p className="text-sm text-muted-foreground">
            Run these commands to confirm all infrastructure is ready:
          </p>
          <TutorialCodeBlock
            code={`# Check ntm & skill manager
ntm --version
jsm list

# Check Agent Mail health
curl http://127.0.0.1:8765/health

# Check brenner CLI
brenner --version
brenner doctor`}
            language="bash"
            title="Terminal"
          />
        </div>

        <Warning>
          <strong>Hardware requirements:</strong> Running three AI agents simultaneously requires
          significant resources. We recommend at least 32GB RAM and 8+ CPU cores. A 64GB RAM VPS
          (like Contabo Cloud VPS 50) works well for persistent sessions.
        </Warning>

        {/* Ready Checkpoint */}
        <div className="p-4 rounded-xl border border-[oklch(0.72_0.19_145/0.3)] bg-[oklch(0.72_0.19_145/0.05)]">
          <p className="text-sm">
            <strong className="text-[oklch(0.72_0.19_145)]">Infrastructure Ready?</strong>{" "}
            <span className="text-muted-foreground">
              If all three tools are working, you&apos;re ready to configure your AI agent
              subscriptions in the next step.
            </span>
          </p>
        </div>
      </section>
    </TutorialStep>
  );
}
