
import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  // 🎵 Audio list
  audioList = [
{ title: 'Song 1', url: '/assets/alexzavesa-dance-playful-night-510786.mp3' }
    // { title: 'Song 2', url: 'assets/audio2.mp3' },
    // { title: 'Song 3', url: 'assets/audio3.mp3' }
  ];

  currentIndex = 0;
  isPlaying = false;

  // ▶ Play / Pause
  togglePlay() {
    const audio = this.audioPlayer.nativeElement;
    if (this.isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }

    this.isPlaying = !this.isPlaying;
  }

  // ⏭ Next
  next() {
    const audio = this.audioPlayer.nativeElement;
    if (this.currentIndex < this.audioList.length - 1) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0;
    }

    audio.load();   // VERY IMPORTANT
    audio.play();
    this.isPlaying = true;
  }

  // ⏮ Previous
  previous() {
    const audio = this.audioPlayer.nativeElement;
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.audioList.length - 1;
    }

    audio.load();   // VERY IMPORTANT
    audio.play();
    this.isPlaying = true;
  }
}
