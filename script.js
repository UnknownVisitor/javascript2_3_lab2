(function() {
    const example = document.getElementById('example')
    const cw1 = document.getElementById('cw1')
    const cw2 = document.getElementById('cw2')
    const cw3 = document.getElementById('cw3')
    const answer = document.getElementById('answer')

    const loadingOverlay = document.getElementById('loading-overlay');

    // Funkcje zarządzające popupem
    function showLoading(message = 'Loading...') {
        if (loadingOverlay) {
            loadingOverlay.querySelector('h1').textContent = message;
            loadingOverlay.style.display = 'flex';
            answer.innerHTML = '';
        }
    }

    function hideLoading() {
        if (loadingOverlay) {
            loadingOverlay.style.display = 'none';
        }
    }

    // Pobieranie danych z własnego pliku JSON===
    example.addEventListener("click", function() {
        // ZMIENIONY URL API NA PODSTAWIE REPOZYTORIUM:
        const customApiUrl = 'https://my-json-server.typicode.com/UnknownVisitor/javascript2_3_lab2/posts';

        showLoading('Pobieranie danych z własnego serwera...');

        const fetchPromise = fetch(customApiUrl).then(response => {
            if (!response.ok) {
                throw new Error(`Błąd serwera: ${response.status}`);
            }
            return response.json();
        });
        const delayPromise = new Promise(resolve => setTimeout(resolve, 1500));

        Promise.all([fetchPromise, delayPromise])
            .then(([posts]) => {

                // Logowanie
                console.log("=== Dane z własnego JSON Server ===");
                console.log(posts);

                // Generowanie treści HTML
                let htmlContent = '<h2>Dane z własnego JSON Server</h2><ul>';

                posts.forEach(post => {
                    // Dostosowane do potencjalnej struktury postów (z uwzględnieniem komentarzy/ocen)
                    const commentsCount = (post.comments && Array.isArray(post.comments)) ? post.comments.length : 0;

                    htmlContent += `
            <li>
              <strong>ID:</strong> ${post.id}<br>
              <strong>Tytuł:</strong> ${post.title || 'Brak tytułu'}<br>
              <strong>Treść:</strong> ${post.body || post.text || 'Brak treści'}
              ${post.rating ? ` <br><strong>Ocena:</strong> ${post.rating}/5` : ''}
              ${commentsCount > 0 ? ` <br><strong>Komentarze:</strong> ${commentsCount}` : ''}
            </li>
            <hr>
          `;
                });

                htmlContent += '</ul>';
                answer.innerHTML = htmlContent;
            })
            .catch(error => {
                console.error('Błąd podczas pobierania danych z własnego API:', error);
                answer.innerHTML = `<p style="color: red;">Błąd podczas ładowania danych z własnego API: ${error.message}</p>`;
            })
            .finally(() => {
                hideLoading();
            });
    })

    //(Przycisk cw1)
    cw1.addEventListener("click", function() {
        showLoading();
        const fetchPromise = fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json());
        const delayPromise = new Promise(resolve => setTimeout(resolve, 2000));

        Promise.all([fetchPromise, delayPromise])
            .then(([posts]) => {
                console.log("=== Wszystkie posty ===");
                console.log(posts);

                let htmlContent = '<h2>Wszystkie posty</h2><ul>';

                posts.forEach(post => {
                    htmlContent += `
<li>
<strong>ID:</strong> ${post.id}<br>
<strong>Tytuł (Title):</strong> ${post.title}<br>
<strong>Treść (Body):</strong> ${post.body}
</li>
<hr>
`;
                });

                htmlContent += '</ul>';
                answer.innerHTML = htmlContent;
            })
            .catch(error => {
                console.error('Błąd podczas pobierania danych:', error);
                answer.innerHTML = `<p style="color: red;">Błąd podczas ładowania danych. Spróbuj ponownie.</p>`;
            })
            .finally(() => {
                hideLoading();
            });
    })

    // (Przycisk cw2)
    cw2.addEventListener("click", function() {
        const postId = 1;
        showLoading(`Pobieranie postu ID: ${postId}...`);

        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Post nie znaleziony lub błąd sieci');
                }
                return response.json();
            })
            .then(post => {
                console.log("=== Pojedynczy post ===");
                console.log(post);

                const htmlContent = `
<div style="border: 1px solid #007bff; padding: 15px; margin-top: 10px; background-color: #e9f5ff; border-radius: 4px;">
<h2>Pojedynczy post (ID: ${post.id})</h2>
<p><strong>ID Użytkownika:</strong> ${post.userId}</p>
<p><strong>Tytuł (Title):</strong> ${post.title}</p>
<p><strong>Treść (Body):</strong> ${post.body}</p>
</div>
`;
                answer.innerHTML = htmlContent;
            })
            .catch(error => {
                console.error('Błąd podczas pobierania pojedynczego postu:', error);
                answer.innerHTML = `<p style="color: red;">Nie udało się pobrać postu: ${error.message}</p>`;
            })
            .finally(() => {
                hideLoading();
            });
    })

    // (Przycisk cw3)
    cw3.addEventListener("click", function() {
        const newPostData = {
            title: 'Nowy post od Użytkownika',
            body: 'To jest treść nowo utworzonego posta metodą POST.',
            userId: 1,
        };

        showLoading('Wysyłanie danych (Processing)...');

        const delay = new Promise(resolve => setTimeout(resolve, 1500));

        const postPromise = fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newPostData),
        }).then(response => response.json());

        Promise.all([postPromise, delay])
            .then(([post]) => {
                console.log("=== Odpowiedź POST ===");
                console.log(post);

                answer.innerHTML = `
<h2>Sukces!</h2>
<p>Dodano nowy post o <strong>ID = ${post.id}</strong></p>
<div style="border: 1px dashed green; padding: 10px; margin-top: 15px; background-color: #d4edda; border-radius: 4px;">
<p><strong>Zwrócone dane:</strong></p>
<p><strong>Tytuł:</strong> ${post.title}</p>
<p><strong>Body:</strong> ${post.body}</p>
</div>
`;
            })
            .catch(error => {
                console.error('Błąd podczas wysyłania postu:', error);
                answer.innerHTML = `<p style="color: red;">Błąd podczas wysyłania postu. Spróbuj ponownie.</p>`;
            })
            .finally(() => {
                hideLoading();
            });
    })

})();
