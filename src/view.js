document.addEventListener( 'DOMContentLoaded', function() {
    const containers = document.querySelectorAll( '.wp-block-create-block-stacked-cards' );

    containers.forEach( container => {
        const gap = parseInt( getComputedStyle(container).getPropertyValue('--scb-card-gap') ) || 20;
        
        let animationType = 'stack';
        if ( container.classList.contains('has-effect-scale-blur') ) animationType = 'scale-blur';
        if ( container.classList.contains('has-effect-fan') ) animationType = 'fan';
        
        // We need to pass attributes like scaleStrength from PHP/Edit to JS?
        // Currently data attributes or CSS variables are best. 
        // For simplicity, let's look for known attributes or hardcode defaults, 
        // BUT better: parse them from a data attribute if we added it.
        // Since we didn't add data-attributes in save.js, let's use sensible defaults 
        // OR read CSS variables if we can set them.
        
        // Let's go back and add CSS variables for strength in Step 132/136 equivalents if needed.
        // For now, I'll use hardcoded defaults matching the block.json defaults 
        // OR try to read them.
        
        const attributes = {
            scaleStrength: parseFloat( getComputedStyle(container).getPropertyValue('--scb-scale-strength') ) || 0.05,
            blurStrength: parseFloat( getComputedStyle(container).getPropertyValue('--scb-blur-strength') ) || 5
        }; 
        // Ideally we should pass these via data-attributes. I will add a step to update save.js to pass these.
        
        const cards = Array.from( container.children );

        // Initial Setup: sticky positioning
        cards.forEach( (card, index) => {
            card.style.position = 'sticky';
            card.style.top = `${ 20 + (index * gap) }px`; // 20px initial offset from top of viewport
            card.style.zIndex = index + 1;
        });

        if ( animationType === 'stack' ) return; // No special effects needed

        // Scroll Animation Logic
        // We need to check per-card if it is "stuck"
        window.addEventListener( 'scroll', () => {
            cards.forEach( (card, index) => {
                const rect = card.getBoundingClientRect();
                const stickyTop = 20 + (index * gap);
                
                // Check if card is at its sticky position (allow small epsilon)
                const isStuck = rect.top <= (stickyTop + 1); 
                
                // Identify the "active" card (the one currently being viewed/stuck)
                // Actually, for "stacked cards" effect:
                // As you scroll past a card (card 1), card 2 comes up and covers it.
                // The effect typically implies the *previous* cards (underneath) shrink or rotate.
                
                // Let's implement a simple effect: 
                // When a card hits the top (isStuck), it stays there.
                // As the NEXT card comes up and covers it, the current card (now behind) might scale down.
                
                // To do this, we need to know the distance of the *next* card from its sticky point.
                
                if ( index < cards.length - 1 ) {
                    const nextCard = cards[index + 1];
                    const nextRect = nextCard.getBoundingClientRect();
                    const nextStickyTop = 20 + ((index + 1) * gap);
                    
                    // Distance of next card from its target sticky top
                    const distance = nextRect.top - nextStickyTop;
                    
                    // If next card is approaching (distance is decreasing), we effect the current card
                    // distance goes from CardHeight down to 0.
                    
                    // Let's simplify: Check if current card is stuck. 
                    if ( isStuck ) {
                        // Calculate how much it is covered by the next card?
                        // Actually, just scale it down as the next card overlaps.
                        
                        // Let's use the distance of next card to determine progress
                        // Max distance is roughly viewport height or card height.
                        const viewHeight = window.innerHeight;
                        
                        // We strictly want it based on overlap.
                        // When next card is 'gap' pixels away from its sticky top, it's fully covering? No.
                        
                        // Simple Logic: 
                        // As next card Moves UP, current card scales DOWN/Rotates.
                        
                        if ( nextRect.top < viewHeight ) {
                            // Normalized progress: 0 when next card is at bottom, 1 when next card is at its sticky top.
                            // Actually, we care about the range where they overlap.
                            
                            // Let's just create a dynamic scale based on scroll position logic relative to this card.
                            // But easiest visual effect:
                            // constant scale down if it is stuck.
                            
						    const delta = nextRect.top - nextStickyTop;
                            const range = 400; // Look-ahead distance
                            
                            // 0 to 1 progress (1 = next card is at its sticky top position)
                            let progress = 1 - ( Math.max(0, Math.min(delta, range)) / range );
                            
                            if ( animationType === 'scale-blur' ) {
                                // Scale down the CURRENT card as the NEXT card slides over it
                                const scale = 1 - ( progress * (attributes.scaleStrength || 0.05) );
                                const blur = progress * (attributes.blurStrength || 5);
                                
                                card.style.transform = `scale(${scale})`;
                                card.style.filter = `blur(${blur}px)`;
                                // Keep opacity 1 for this effect usually
                            } else if ( animationType === 'fan' ) {
                                // Fan deck effect
                                // The cards underneath should slide down slightly as they get covered?
                                // Actually, typical Fan effect: they are visible at top.
                                // But since we are stacking sticky, they naturally stay at top.
                                
                                // To make them look like a deck, maybe we scale them down AND move them down/up?
                                // Let's just do a scale + slight translateY to reveal more header
                                const scale = 1 - ( progress * (attributes.scaleStrength || 0.05) );
                                const translateY = progress * 10; // Move down 10px to reveal less? Or up?
                                
                                card.style.transform = `scale(${scale}) translateY(${translateY}px)`;
                            }

                        }
                    } else {
                        // Reset if not stuck
                        card.style.transform = 'none';
                        card.style.filter = 'none';
                        card.style.opacity = '1';
                    }
                }
            });
        });

    });
} );
