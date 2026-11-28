-- Add Word Dive to the existing daily free game access table.
ALTER TABLE public.game_daily_plays
  DROP CONSTRAINT IF EXISTS game_daily_plays_game_type_check;

ALTER TABLE public.game_daily_plays
  ADD CONSTRAINT game_daily_plays_game_type_check
  CHECK (game_type IN ('wordle', 'wordsearch', 'word-dive'));
