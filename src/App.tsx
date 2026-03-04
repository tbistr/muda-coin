// App.tsx
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function formatMUDA(n: number) {
	return n.toLocaleString(undefined, {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	});
}

export default function App() {
	const [balance, setBalance] = React.useState<number>(0);
	const [isMining, setIsMining] = React.useState(false);

	React.useEffect(() => {
		if (!isMining) return;

		const id = window.setInterval(() => {
			const reward = 0.01 + Math.random() * 0.24;
			setBalance((b) => b + reward);
		}, 120);

		return () => window.clearInterval(id);
	}, [isMining]);

	return (
		<div className="min-h-dvh w-full flex items-center justify-center p-6 bg-background">
			<Card className="w-full max-w-2xl">
				<CardHeader className="text-center">
					<CardTitle className="text-2xl">MUDA TOKEN</CardTitle>
				</CardHeader>

				<CardContent className="space-y-8">
					<div className="text-center">
						<div className="text-sm text-muted-foreground">残高</div>
						<div className="mt-2 font-bold tracking-tight tabular-nums text-5xl sm:text-6xl">
							{formatMUDA(balance)}{" "}
							<span className="text-2xl sm:text-3xl align-middle">MUDA</span>
						</div>
						<div className="mt-2 text-xs text-muted-foreground">
							※ネットワーク/DBなし。完全ローカルで増えます（ムダ）
						</div>
					</div>

					<div className="flex items-center justify-center">
						<Button
							size="lg"
							className="h-16 px-10 text-lg"
							variant={isMining ? "secondary" : "default"}
							onClick={() => setIsMining((v) => !v)}
						>
							{isMining ? "停止する" : "マイニングする"}
						</Button>
					</div>

					<div className="flex items-center justify-center gap-3">
						<Button
							variant="outline"
							onClick={() => setBalance(0)}
							disabled={isMining}
						>
							リセット
						</Button>
						<Button
							variant="ghost"
							onClick={() => setBalance((b) => b + 100)}
							title="ズル（仕様）"
						>
							+100（ズル）
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
