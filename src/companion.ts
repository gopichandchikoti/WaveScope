/** Nothing answers the local API: the page is hosted without the companion, or the companion has stopped. */
export class CompanionUnavailableError extends Error {
  constructor() {
    super('This needs the WaveScope companion on your computer, or the Android app.');
    this.name = 'CompanionUnavailableError';
  }
}
