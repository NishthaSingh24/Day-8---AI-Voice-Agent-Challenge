import { Button } from '@/components/livekit/button';

import { motion } from 'motion/react';
import { Search, FileText, Footprints, Mic, CloudRain } from 'lucide-react';

function WelcomeImage() {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
      className="relative mb-8"
    >
      <motion.div
        animate={{
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 blur-xl rounded-full" />
        <div className="relative bg-zinc-900 p-8 rounded-sm border border-zinc-700 shadow-2xl grayscale">
          <Search className="w-20 h-20 text-zinc-400" strokeWidth={1} />
          <motion.div
            animate={{
              y: [0, 5, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -top-4 -right-4"
          >
            <CloudRain className="w-12 h-12 text-zinc-500" />
          </motion.div>
          <motion.div
            animate={{
              x: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
            className="absolute -bottom-2 -left-2"
          >
            <Footprints className="w-8 h-8 text-zinc-600" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
}

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  return (
    <div ref={ref}>
      <section className="bg-background flex flex-col items-center justify-center text-center px-4 font-serif">
        <WelcomeImage />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-3 text-foreground tracking-widest uppercase border-b-2 border-primary/20 pb-2">
            NOIR CITY
          </h1>
          <p className="text-primary/80 max-w-prose text-xl leading-7 font-medium mb-2 italic">
            🕵️ The Case of the Vanishing Starlet
          </p>
          <p className="text-muted-foreground max-w-md text-sm leading-6">
            It's a cold, rainy night. A client is waiting.
            <br />
            Question suspects. Find clues. Solve the case.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <Button
            variant="secondary"
            size="lg"
            onClick={onStartCall}
            className="mt-8 w-72 h-16 text-xl font-bold uppercase tracking-widest shadow-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 border border-zinc-700"
          >
            <Mic className="w-6 h-6 mr-2" />
            TAKE THE CASE
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-8 flex flex-wrap gap-3 justify-center max-w-2xl"
        >
          {['🔍 Investigate', '💬 Interrogate', '📁 Evidence', '🍸 Noir Atmosphere'].map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-sm text-sm font-medium text-zinc-400 uppercase tracking-wide"
            >
              {item}
            </motion.span>
          ))}
        </motion.div>
      </section>

      <div className="fixed bottom-5 left-0 flex w-full items-center justify-center">
        <p className="text-muted-foreground max-w-prose pt-1 text-xs leading-5 font-normal text-pretty md:text-sm">
          Need help getting set up? Check out the{' '}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://docs.livekit.io/agents/start/voice-ai/"
            className="underline"
          >
            Voice AI quickstart
          </a>
          .
        </p>
      </div>
    </div>
  );
};
