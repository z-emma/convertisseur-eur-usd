# ToDo

Cette liste recense les améliorations et refactorings qui pourraient être apportés au projet avec plus de temps.

## Sur la partie technique
- Alléger le composant principal en migrant une partie de la logique dans un service
- Étudier l'utilisation des signals Angular pour gérer l’état au lieu de variable globale (comme this.taux, mode etc)
- Ajouter des tests unitaires
- Ajouter un arrondi sur les taux et montants convertis afin d'éviter les imprécisions liées aux nombres flottants.

## UX / UI
- Améliorer la mise en forme (espacements, alignements, visuel général)
- Ajouter une indication visuelle plus claire lorsque le taux forcé est désactivé automatiquement
- Formater les montants et taux (nombre de décimales, symbole de devise)
