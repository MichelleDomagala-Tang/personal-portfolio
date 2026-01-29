import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-creative',
  imports: [CommonModule, FormsModule],
  templateUrl: './creative.html',
  styleUrl: './creative.scss'
})
export class CreativeComponent {
  isPlaying = signal(false);
  currentTrackIndex = signal(0);
  coffeeCount = signal(3);
  jokeRevealed = signal(false);
  currentJokeIndex = signal(0);
  currentCommand = '';
  terminalHistory = signal<Array<{command: string}>>([]);
  get terminalHistoryValue() {
    return this.terminalHistory();
  }

  tracks = [
    { title: 'Synthwave Dreams', artist: 'Code Composer' },
    { title: 'Binary Sunset', artist: 'Digital Artist' },
    { title: 'Algorithm Blues', artist: 'The Developers' }
  ];

  jokes = [
    { setup: 'Why do programmers prefer dark mode?', punchline: 'Because light attracts bugs! 🐛' },
    { setup: 'How many programmers does it take to change a light bulb?', punchline: 'None, that\'s a hardware problem! 💡' },
    { setup: 'Why do Java developers wear glasses?', punchline: 'Because they don\'t C#! 👓' }
  ];

  coffeeTypes = [
    { name: 'Espresso', percentage: 40 },
    { name: 'Latte', percentage: 35 },
    { name: 'Cold Brew', percentage: 25 }
  ];

  terminalCommands = {
    help: 'Available commands: help, about, skills, contact, clear, coffee, joke',
    about: 'Michelle DT - Full-stack developer passionate about creating amazing experiences',
    skills: 'Angular, TypeScript, React, Node.js, and a whole lot of coffee!',
    contact: 'Email: michelledt.@example.com | GitHub: @michelledt',
    clear: '',
    coffee: `Coffee count: ${this.coffeeCount()} cups today. Keep it brewing! ☕`,
    joke: this.jokes[0].setup + ' - ' + this.jokes[0].punchline
  };

  currentTrack = () => this.tracks[this.currentTrackIndex()];
  currentJoke = () => this.jokes[this.currentJokeIndex()];

  togglePlay(): void {
    this.isPlaying.set(!this.isPlaying());
  }

  nextTrack(): void {
    this.currentTrackIndex.set((this.currentTrackIndex() + 1) % this.tracks.length);
  }

  addCoffee(): void {
    this.coffeeCount.set(this.coffeeCount() + 1);
    this.coffeeTypes = this.coffeeTypes.map(type => ({
      ...type,
      percentage: Math.floor(Math.random() * 50) + 25
    }));
  }

  revealPunchline(): void {
    this.jokeRevealed.set(!this.jokeRevealed());
  }

  nextJoke(): void {
    this.currentJokeIndex.set((this.currentJokeIndex() + 1) % this.jokes.length);
    this.jokeRevealed.set(false);
  }

  executeCommand(): void {
    const command = this.currentCommand.trim().toLowerCase();
    if (command) {
      this.terminalHistory.set([...this.terminalHistory(), { command: this.currentCommand }]);
      
      const response = this.terminalCommands[command as keyof typeof this.terminalCommands];
      if (response !== undefined) {
        if (response) {
          this.terminalHistory.set([...this.terminalHistory(), { command: response }]);
        }
      } else {
        this.terminalHistory.set([...this.terminalHistory(), { command: `Command not found: ${command}. Type 'help' for available commands.` }]);
      }
      
      this.currentCommand = '';
    }
  }
}
