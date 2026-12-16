import { render, screen, userEvent } from '@testing-library/react-native';
import { CrashScreen } from './CrashScreen';

const resetError = jest.fn();

beforeEach(() => {
  resetError.mockReset();
});

describe('CrashScreen', () => {
  it('affiche un message en français sans exposer l’erreur technique', async () => {
    await render(<CrashScreen error={new Error('TypeError: x is undefined')} resetError={resetError} />);

    expect(screen.getByText('Une erreur est survenue')).toBeOnTheScreen();
    expect(
      screen.getByText('L’application a rencontré un problème inattendu. Vous pouvez réessayer.'),
    ).toBeOnTheScreen();
    expect(screen.queryByText(/x is undefined/)).not.toBeOnTheScreen();
  });

  it('appelle resetError quand on appuie sur « Réessayer »', async () => {
    const user = userEvent.setup();
    await render(<CrashScreen error={new Error('boom')} resetError={resetError} />);

    await user.press(screen.getByRole('button', { name: 'Réessayer' }));

    expect(resetError).toHaveBeenCalledTimes(1);
  });
});
