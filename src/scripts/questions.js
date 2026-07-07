/**
 * Quiz Questions — Mix of Multiple-Choice (choix multiples) and Text-Input (saisir) questions.
 * Appropriate for developer with ~1 year of experience.
 * Features adaptive difficulty fallback:
 * - Choice question: if failed once, fallbacks to "easier" sub-question.
 * - Input question: if failed after 3 attempts, fallbacks to "easier" sub-question.
 */

export const questions = [
  {
    id: 1,
    domain: 'Linux',
    type: 'choice',
    question: 'Quelle option de la commande `ls` permet d\'afficher les fichiers cachés (commençant par un point) ?',
    options: ['-a', '-l', '-h', '-r'],
    correct: 0,
    easier: {
      domain: 'Linux (Facile)',
      type: 'choice',
      question: 'Quelle commande Linux permet d\'afficher le dossier de travail courant ?',
      options: ['pwd', 'cd', 'ls', 'mkdir'],
      correct: 0
    }
  },
  {
    id: 2,
    domain: 'Git',
    type: 'input',
    question: 'Saisissez la commande Git complète permettant d\'enregistrer localement vos modifications indexées (stage) avec le message "feat: init" :',
    correctAnswers: ['git commit -m "feat: init"', 'git commit -m \'feat: init\'', 'git commit -m feat: init'],
    placeholder: 'Exemple: git commit -m "message"',
    easier: {
      domain: 'Git (Facile)',
      type: 'input',
      question: 'Saisissez la commande Git permettant d\'ajouter un fichier nommé `index.html` à la zone d\'indexation (staging area) :',
      correctAnswers: ['git add index.html'],
      placeholder: 'Exemple: git add nom_fichier'
    }
  },
  {
    id: 3,
    domain: 'Réseau',
    type: 'choice',
    question: 'Quel protocole sécurisé, successeur de HTTP, utilise TLS/SSL pour chiffrer les requêtes web ?',
    options: ['HTTPS', 'FTP', 'SMTP', 'SSH'],
    correct: 0,
    easier: {
      domain: 'Réseau (Facile)',
      type: 'choice',
      question: 'Quel est le numéro de port par défaut utilisé par le protocole HTTP non sécurisé ?',
      options: ['80', '443', '22', '8080'],
      correct: 0
    }
  },
  {
    id: 4,
    domain: 'Python',
    type: 'choice',
    question: 'Quelle méthode de liste permet d\'ajouter un élément à la toute fin d\'une liste existante en Python ?',
    options: ['append', 'add', 'push', 'insert'],
    correct: 0,
    easier: {
      domain: 'Python (Facile)',
      type: 'choice',
      question: 'Quel mot-clé est utilisé pour déclarer une fonction en Python ?',
      options: ['def', 'function', 'func', 'define'],
      correct: 0
    }
  },
  {
    id: 5,
    domain: 'JavaScript',
    type: 'input',
    question: 'Quelle méthode sur les tableaux JavaScript permet de créer un nouveau tableau contenant uniquement les éléments qui valident une condition (via un callback) ?',
    correctAnswers: ['filter', 'filter()', 'Array.prototype.filter'],
    placeholder: 'Exemple: map',
    easier: {
      domain: 'JavaScript (Facile)',
      type: 'input',
      question: 'Saisissez l\'opérateur recommandé en JavaScript pour effectuer une comparaison d\'égalité stricte (sans conversion de type) :',
      correctAnswers: ['==='],
      placeholder: 'Exemple: =='
    }
  },
  {
    id: 6,
    domain: 'SQL',
    type: 'choice',
    question: 'Quel mot-clé SQL permet de supprimer les doublons dans les résultats d\'une requête SELECT ?',
    options: ['DISTINCT', 'UNIQUE', 'GROUP BY', 'LIMIT'],
    correct: 0,
    easier: {
      domain: 'SQL (Facile)',
      type: 'choice',
      question: 'Quelle clause SQL permet de filtrer les résultats selon une condition ?',
      options: ['WHERE', 'HAVING', 'GROUP BY', 'JOIN'],
      correct: 0
    }
  },
  {
    id: 7,
    domain: 'Algorithmes',
    type: 'choice',
    question: 'Quelle structure de données linéaire fonctionne selon le principe LIFO (Last In, First Out) ?',
    options: ['Une Pile (Stack)', 'Une File (Queue)', 'Une Liste chaînée', 'Un Arbre binaire'],
    correct: 0,
    easier: {
      domain: 'Algorithmes (Facile)',
      type: 'choice',
      question: 'Quelle structure de données permet d\'associer des clés uniques à des valeurs pour un accès ultra-rapide ?',
      options: ['Table de hachage / Dictionnaire', 'Tableau simple', 'File d\'attente', 'Pile'],
      correct: 0
    }
  },
  {
    id: 8,
    domain: 'Culture',
    type: 'input',
    question: 'Quel langage de balisage standardisé est utilisé pour structurer le contenu d\'une page web ? (Saisir son acronyme de 4 lettres)',
    correctAnswers: ['html', 'HTML'],
    placeholder: 'Exemple: json',
    easier: {
      domain: 'Culture (Facile)',
      type: 'input',
      question: 'Quel langage de feuilles de style est utilisé pour mettre en forme et styliser une page HTML ? (Saisir son acronyme de 3 lettres)',
      correctAnswers: ['css', 'CSS'],
      placeholder: 'Exemple: xml'
    }
  },
  {
    id: 9,
    domain: 'Culture informatique',
    type: 'choice',
    question: 'Quel service d\'hébergement de code Git (représenté par un logo d\'octocat) est le plus largement utilisé dans le monde ?',
    options: ['GitHub', 'GitLab', 'Bitbucket', 'SourceForge'],
    correct: 0,
    easier: {
      domain: 'Culture informatique (Facile)',
      type: 'choice',
      question: 'Qui est le développeur principal à l\'origine du noyau Linux et du système de versioning Git ?',
      options: ['Linus Torvalds', 'Bill Gates', 'Dennis Ritchie', 'Ada Lovelace'],
      correct: 0
    }
  }
];
