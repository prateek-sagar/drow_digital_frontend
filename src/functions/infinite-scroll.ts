export function infiniteScroll() {
    const scrollContainers = document.querySelectorAll('.infinite-scroll-container');

    scrollContainers.forEach(container=> {
        const track = container.querySelector('.infinite-scroll-track') as HTMLElement;

        if (!track) return;
        const _span = track.querySelector('span');

        if (!_span) return;
        // calculate the width of the container
        // calculate the width of the track 
        const containerWidth = parseFloat(getComputedStyle(container).width);
        const trackWidth = parseFloat(getComputedStyle(track).width);
        
        if (trackWidth < containerWidth) {
            const styles = getComputedStyle(track);
            const scrollPercentage = styles.getPropertyValue('--scroll-percentage').trim();
            const ratio = (trackWidth / containerWidth) * 100;
            const scrollTo = ratio / 2;
            
            console.warn('Track width is less than container width. Infinite scroll may not work as expected.');
            // track.style.setProperty('--scroll-percentage', scrollTo.toString());
            // return;
        }

        track.appendChild(_span.cloneNode(true));
    });
}
