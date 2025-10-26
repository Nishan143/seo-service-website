  // Chat toggle
    const chatBtn = document.getElementById('chatBtn');
    const chatPopup = document.getElementById('chatPopup');
    const closeChat = document.getElementById('closeChat');

    chatBtn.addEventListener('click', () => chatPopup.classList.toggle('active'));
    closeChat.addEventListener('click', () => chatPopup.classList.remove('active'));

    // Counter animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    const startCounting = () => {
      counters.forEach(counter => {
        const updateCount = () => {
          const target = +counter.getAttribute('data-target');
          const count = +counter.innerText;
          const increment = target / speed;

          if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCount, 20);
          } else {
            counter.innerText = target;
          }
        };
        updateCount();
      });
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startCounting();
          observer.disconnect();
        }
      });
    });

    observer.observe(document.querySelector('.stats-row'));

    // hhjh
    document.addEventListener('DOMContentLoaded', () => {
    const badge = document.getElementById('animated-badge');
    const originalText = badge.textContent;

    // A simple opacity fade-in animation for the text content
    badge.style.opacity = 0;
    badge.style.transition = 'opacity 1s ease-in-out';

    setTimeout(() => {
        badge.style.opacity = 1;
    }, 100);

    // *Optional: Add a "typing" effect if a more complex animation is desired*
    // For a complex animation, consider using a library like GSAP or a CSS-only keyframe approach.
});
// hdkhsj
document.addEventListener('DOMContentLoaded', () => {
    // 1. Badge Fade-in
    const badge = document.getElementById('animated-issue-badge');
    badge.style.transition = 'opacity 1s ease-out';
    
    // Animate the badge first
    setTimeout(() => {
        badge.style.opacity = 1;
    }, 100);

    // 2. Staggered Card Animation
    const cards = [];
    for (let i = 1; i <= 6; i++) {
        cards.push(document.getElementById(`card-${i}`));
    }

    cards.forEach((card, index) => {
        if (card) {
            // Apply initial hidden state for animation
            card.style.opacity = 0;
            
            // Calculate delay for staggered effect (e.g., 100ms between cards)
            const delay = 500 + index * 100;

            // Apply the CSS animation with a delay
            setTimeout(() => {
                card.style.animation = `cardPopIn 0.6s ease-out forwards`;
            }, delay);
        }
    });
});
// hhjgjhg

document.addEventListener('DOMContentLoaded', () => {
    const ctaBox = document.getElementById('animated-cta-box');

    // Set the CSS animation properties with a slight delay
    setTimeout(() => {
        if (ctaBox) {
            ctaBox.style.animation = 'ctaFadeUp 0.8s ease-out forwards';
        }
    }, 100); 
    // This animation will make the box slide up and fade in, 
    // complementing the animations used in the previous sections.
});
// jlhJHL
document.addEventListener('DOMContentLoaded', () => {
    // Select all cards by their IDs
    const cardIds = [
        'benefit-card-1', 'benefit-card-2', 'benefit-card-3', 
        'benefit-card-4', 'benefit-card-5', 'benefit-card-6'
    ];
    const cards = cardIds.map(id => document.getElementById(id)).filter(card => card);

    // Staggered Card Animation
    cards.forEach((card, index) => {
        // Calculate a unique delay for each card
        // Animation starts at 0.1s and increases by 0.1s per card
        const delay = 0.1 + index * 0.1; 

        // Apply the CSS animation with a delay
        setTimeout(() => {
            card.style.animation = `cardSlideUp 0.6s ease-out forwards`;
        }, delay * 1000);
    });
});
// hkdjkjf
document.addEventListener('DOMContentLoaded', () => {
    const categoryButtons = document.querySelectorAll('.category-btn');

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Remove 'active-btn' from all buttons
            categoryButtons.forEach(btn => {
                btn.classList.remove('active-btn');
            });

            // 2. Add 'active-btn' to the clicked button
            button.classList.add('active-btn');
            
            // OPTIONAL: Log the selected category to the console for testing
            const selectedCategory = button.getAttribute('data-category');
            console.log(`Selected category: ${selectedCategory}`);
            
            // NOTE: In a real application, you would add AJAX/fetch code here 
            // to load the results corresponding to the selected category.
        });
    });
});
// hkjhkjahfjhaf

document.addEventListener('DOMContentLoaded', () => {
    // Function to clone and append elements for infinite scroll
    const setupInfiniteScroll = (rowId) => {
        const row = document.getElementById(rowId);
        if (row) {
            // Clone all children (tags)
            const children = Array.from(row.children);
            children.forEach(child => {
                const clone = child.cloneNode(true); // Deep clone
                row.appendChild(clone);
            });
        }
    };

    // Apply to both feature tag rows
    setupInfiniteScroll('featureRow1');
    setupInfiniteScroll('featureRow2');

    // Optional: Add more interactivity here if needed later, e.g.,
    // handling clicks on the message button or other elements.
    const messageBtn = document.querySelector('.message-btn');
    if (messageBtn) {
        messageBtn.addEventListener('click', () => {
            alert('Opening message client/contact form...');
            // In a real application, you might open a modal or navigate to a contact page.
        });
    }
});
// hgggggggggggggggggggggggggggggggggggggg

 document.addEventListener('DOMContentLoaded', (event) => {
      const steps = document.querySelectorAll('.step-item');

      // Function to sequentially show the steps with a delay
      function showStepsSequentially(index) {
        if (index < steps.length) {
          // Add the class to trigger the CSS transition
          steps[index].classList.add('is-visible');

          // Call the next step after a delay (e.g., 400ms)
          setTimeout(() => {
            showStepsSequentially(index + 1);
          }, 400); // Adjust this delay to control animation speed
        }
      }

      // Start the sequence
      showStepsSequentially(0);
    });