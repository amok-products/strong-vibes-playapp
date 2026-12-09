// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 AMOK / Europe Magic Wand

import { LifeBuoy, X, Bluetooth } from 'lucide-react';

/**
 * Why the help panel is open:
 * - `not-found`   the device chooser was closed without picking a device
 * - `failed`      a device was picked but the GATT connect/discovery failed
 * - `no-response` connected to an EMW, but it never answered (Device.Info /
 *                 Motor.State) — almost always the protocol lock held by the EMW app
 * - `unsupported` this browser has no Web Bluetooth
 * - `manual`      opened from the header help button
 */
export type ConnectionHelpReason = 'not-found' | 'failed' | 'no-response' | 'unsupported' | 'manual';

interface ConnectionHelpProps {
  reason: ConnectionHelpReason;
  onConnect: () => void;
  onClose: () => void;
}

const TITLES: Record<ConnectionHelpReason, string> = {
  'not-found': 'Didn’t see your wand in the list?',
  failed: 'Couldn’t connect to the wand',
  'no-response': 'Connected, but the wand isn’t responding',
  unsupported: 'This browser can’t use Bluetooth',
  manual: 'Connection help',
};

export default function ConnectionHelp({ reason, onConnect, onClose }: ConnectionHelpProps) {
  if (reason === 'unsupported') {
    return (
      <Frame title={TITLES.unsupported} onClose={onClose}>
        <p>
          The Playapp needs Web Bluetooth. Open it in <strong>Chrome or Edge</strong> on a computer or an
          Android phone. Firefox and Safari, and every browser on iPhone and iPad, don’t support it.
        </p>
      </Frame>
    );
  }

  return (
    <Frame title={TITLES[reason]} onClose={onClose}>
      <p>
        After it’s plugged in, the wand serves the <strong>first app that talks to it</strong> and ignores
        every other app until it loses power. Usually the EMW app got there first.
      </p>
      <ol className="list-decimal pl-5 space-y-1.5">
        <li>
          <strong>Close the EMW app</strong> on every phone or tablet nearby. It reconnects by itself, so it must be fully closed, not just in the background.
          <ul className="list-disc pl-5 mt-1 space-y-0.5">
            <li>Android: Settings › Apps › EuropeMagicWand › Force stop.</li>
            <li>
              iPhone or iPad: swipe the Europe Magic Wand app away in the App Switcher. To be sure, also
              switch off Settings › Privacy &amp; Security › Bluetooth › Europe Magic Wand.
            </li>
          </ul>
        </li>
        <li>
          <strong>Unplug the wand for at least 30 seconds</strong> so it loses power completely, then plug it
          back in. Turning it off with its button isn’t enough.
        </li>
        <li>
          <strong>Connect from the Playapp first</strong>, before any other app.
        </li>
      </ol>
      <p className="text-surface-500 dark:text-surface-400">
        Also check that Bluetooth is on and you’re using Chrome or Edge. To use the EMW app again later,
        unplug the wand for 30 seconds first.
      </p>
      <div className="pt-1">
        <button onClick={onConnect} className="btn-primary btn-sm inline-flex items-center gap-1.5">
          <Bluetooth className="w-3.5 h-3.5" />
          Connect again
        </button>
      </div>
    </Frame>
  );
}

function Frame({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="max-w-5xl mx-auto px-4 pt-3" role="region" aria-label="Connection help">
      <div className="panel border-l-4 border-l-accent-500 p-4">
        <div className="flex items-start gap-2">
          <LifeBuoy className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0 space-y-2 text-sm text-surface-700 dark:text-surface-200">
            <h2 className="text-base font-semibold text-surface-800 dark:text-surface-100">{title}</h2>
            {children}
          </div>
          <button onClick={onClose} className="btn-ghost btn-sm rounded-full p-1.5 shrink-0" title="Close help">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
