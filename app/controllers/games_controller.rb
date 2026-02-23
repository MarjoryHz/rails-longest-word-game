class GamesController < ApplicationController
  def new
    @grille = ("A".."Z").to_a.sample(10)
  end

  def score
    answer_letters = params[:answer].chars
    grille_letters = params[:grille].chars

    # 1 Vérifier que toutes les lettres sont dans la grille
    valid = answer_letters.all? { |letter| grille_letters.include?(letter) }

      if valid
        # Les lettres correspondent ✓
        render json: { success: true, message: "Réponse valide!" }
      else
        # Les lettres ne correspondent pas ✗
        render json: { success: false, message: "Certaines lettres ne sont pas dans la grille" }
      end
    # 2 Vérifier si le mot existe dans l'API
  end
end
