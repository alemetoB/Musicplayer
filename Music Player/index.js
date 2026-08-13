 let progress = document.getElementById('progress-bar');
            let song = document.getElementById('song');
            let crtlIcon = document.getElementById('ctrlIcon');
            let timeDisplay = document.getElementById('time-display');

            song.onloadedmetadata = function(){
                progress.max = song.duration;
                progress.value = song.currentTime;
            }

            // Update time display as song plays
            song.ontimeupdate = function(){
                let minutes = Math.floor(song.currentTime / 60);
                let seconds = Math.floor(song.currentTime % 60);
                let totalMinutes = Math.floor(song.duration / 60);
                let totalSeconds = Math.floor(song.duration % 60);
                
                timeDisplay.textContent = 
                    (minutes < 10 ? "0" + minutes : minutes) + ":" + 
                    (seconds < 10 ? "0" + seconds : seconds) + " / " +
                    (totalMinutes < 10 ? "0" + totalMinutes : totalMinutes) + ":" + 
                    (totalSeconds < 10 ? "0" + totalSeconds : totalSeconds);
            }

            function playpause(){
               if (crtlIcon.classList.contains("fa-pause")) {
                   crtlIcon.classList.remove("fa-pause");
                   crtlIcon.classList.add("fa-play");
                   song.pause();
               } else {
                   crtlIcon.classList.remove("fa-play");
                   crtlIcon.classList.add("fa-pause");
                   song.play();
               }
            }

            if (song) {
                setInterval(() => {
                progress.value = song.currentTime;
            },500);  
        }
        
        progress.onchange = function(){
             song.play();
             song.currentTime = progress.value;
             crtlIcon.classList.remove("fa-play");
             crtlIcon.classList.add("fa-pause");
         }
