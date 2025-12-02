import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'duration',
    standalone: true
})
export class DurationPipe implements PipeTransform {

    transform(value: number | undefined | null): string {
        if (!value && value !== 0) {
            return '';
        }

        // Assuming value is in seconds.
        // If the previous code assumed minutes, we might need to adjust or clarify.
        // Given the request for "sec", seconds is the most logical unit.

        const secondsInDay = 86400;
        const secondsInHour = 3600;
        const secondsInMinute = 60;

        const days = Math.floor(value / secondsInDay);
        const hours = Math.floor((value % secondsInDay) / secondsInHour);
        const minutes = Math.floor((value % secondsInHour) / secondsInMinute);
        const seconds = Math.floor(value % secondsInMinute);

        const parts: string[] = [];

        if (days > 0) {
            parts.push(`${days}d`);
        }
        if (hours > 0) {
            parts.push(`${hours}h`);
        }
        if (minutes > 0) {
            parts.push(`${minutes}m`);
        }
        if (seconds > 0 || parts.length === 0) {
            parts.push(`${seconds}s`);
        }

        return parts.join(' ');
    }

}
