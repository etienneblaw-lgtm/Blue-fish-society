// Vue stable du lecteur pour les œuvres du labo. Le lecteur a deux platines (voir RadioPlayer.astro)
// et bascule de l'une à l'autre : une œuvre ne doit donc jamais garder un <audio> en main.
// Elle lit `paused` et écoute « play » / « pause » ici, quelle que soit la platine active.
class PlayerAudio extends EventTarget {
  source: HTMLAudioElement | null = null;

  get paused(): boolean {
    return this.source?.paused ?? true;
  }
}

export const playerAudio = new PlayerAudio();
