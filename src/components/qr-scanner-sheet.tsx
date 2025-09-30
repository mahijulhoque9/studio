"use client"

import { useState } from "react";
import { QrCode, Loader2, Sparkles, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { analyzeQrCode, type AnalyzeQrCodeOutput } from "@/ai/flows/analyze-qr-code-prompt";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function QrScannerSheet() {
    const [qrText, setQrText] = useState("");
    const [loading, setLoading] = useState(false);
    const [analysis, setAnalysis] = useState<AnalyzeQrCodeOutput | null>(null);
    const { toast } = useToast();

    const handleAnalyze = async () => {
        if (!qrText) {
            toast({
                variant: "destructive",
                title: "Input missing",
                description: "Please enter text from a QR code to analyze.",
            });
            return;
        }

        setLoading(true);
        setAnalysis(null);
        try {
            const result = await analyzeQrCode({ qrCodeText: qrText });
            setAnalysis(result);
        } catch (error) {
            console.error(error);
            toast({
                variant: "destructive",
                title: "Analysis Failed",
                description: "Could not analyze the QR code data.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Sheet onOpenChange={() => { setAnalysis(null); setQrText(""); }}>
            <SheetTrigger asChild>
                <Button size="icon" className="h-16 w-16 rounded-full shadow-lg -translate-y-4 bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:ring-primary">
                    <QrCode className="h-8 w-8" />
                    <span className="sr-only">Scan QR Code</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="rounded-t-lg max-w-2xl mx-auto">
                <SheetHeader>
                    <SheetTitle>Scan & Pay</SheetTitle>
                    <SheetDescription>
                        Point your camera at a QR code or enter its content below.
                    </SheetDescription>
                </SheetHeader>
                <div className="py-6 space-y-4">
                    <div className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden relative">
                        <ScanLine className="absolute h-1/2 w-full text-primary/50" style={{ animation: 'scan 2.5s infinite cubic-bezier(0.25, 0.1, 0.25, 1.0)' }}/>
                        <style jsx>{`
                            @keyframes scan {
                                0% { transform: translateY(-75%); }
                                50% { transform: translateY(75%); }
                                100% { transform: translateY(-75%); }
                            }
                        `}</style>
                        <p className="text-muted-foreground z-10 font-medium">Camera view placeholder</p>
                    </div>

                    <div className="flex w-full items-center space-x-2">
                        <Input
                            type="text"
                            placeholder="Or enter QR code text"
                            value={qrText}
                            onChange={(e) => setQrText(e.target.value)}
                        />
                        <Button onClick={handleAnalyze} disabled={loading} size="icon" variant="secondary">
                            {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                            <span className="sr-only">Analyze</span>
                        </Button>
                    </div>
                    {analysis && (
                        <Card className="bg-background">
                            <CardHeader>
                                <CardTitle className="text-base">Analysis Result</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                                <p><span className="font-semibold">Context:</span> {analysis.context}</p>
                                <p><span className="font-semibold">Suggested Action:</span> {analysis.suggestedAction}</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
}
