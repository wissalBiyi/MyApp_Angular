<img width="649" height="727" alt="angular6" src="https://github.com/user-attachments/assets/ceee190c-8ad4-4b7a-a0a4-347d50e2aaa1" /># Rapport de TP : Gestion de Produits avec Angular

## 1. Installation de l'environnement
Installation de Node.js et Angular CLI pour préparer le terrain.
<img width="860" height="520" alt="angular1" src="https://github.com/user-attachments/assets/1d870c3a-0e8a-4a04-b796-411e770ea33c" />


## 2. Création et Lancement du projet
Génération de l'application "MyApp".
<img width="870" height="641" alt="angular2" src="https://github.com/user-attachments/assets/5f6485eb-a22a-46c4-8631-5930f049ad38" />
Lancement ng serve
<img width="862" height="276" alt="angular3" src="https://github.com/user-attachments/assets/283cfac6-c508-4583-9975-49641d68a59d" />
Page d'accueil par défaut
<img width="1366" height="686" alt="angular4" src="https://github.com/user-attachments/assets/ae5a91f1-c510-44f8-8e47-212b37459dcf" />

## 3. Configuration et Design
Installation de Bootstrap et création de la structure des dossiers pour les composants et services.
<img width="620" height="444" alt="angular5" src="https://github.com/user-attachments/assets/37f97d12-1cd0-4bbb-971b-cfcd19da8789" />


## 4. Architecture et Composants
Génération des composants `Home` et `Products`.

<img width="649" height="727" alt="angular6" src="https://github.com/user-attachments/assets/aa442d17-4966-4fa6-acfb-a867416cc212" />

## 5. Routage et Navigation
Mise en place de la barre de navigation et des routes.
<img width="705" height="205" alt="angular9A" src="https://github.com/user-attachments/assets/571b546b-77e3-4a62-8263-c39f4989a559" />
Affichage des produits :
<img width="673" height="457" alt="angular10" src="https://github.com/user-attachments/assets/8b64e142-8599-477a-b8c4-c9fae15d023d" />

## 6. Gestion de l'état "selected" 

J'ai mis en place une logique d'affichage conditionnel pour la colonne "Selected". Au lieu d'afficher simplement du texte, l'application utilise des icônes pour représenter l'état du produit.

Vérification de l'état (true/false) :
Rendu avec icônes de validation :
<img width="699" height="346" alt="angular12" src="https://github.com/user-attachments/assets/d6d82a68-7d7f-4661-9240-aa6d6658ba45" />

## 7.  Implémentation de la suppression

Pour permettre la gestion des produits, j'ai ajouté une colonne d'actions contenant un bouton de suppression pour chaque ligne.

Interface avec bouton de suppression :
Logique de suppression dans le composant :
La méthode handleDelete(product) demande une confirmation à l'utilisateur avant d'appeler le service pour supprimer la donnée du backend.
<img width="701" height="391" alt="angular13" src="https://github.com/user-attachments/assets/00c5304b-664b-46c7-9584-660882bd52de" />
confirmation :
<img width="698" height="438" alt="angular15" src="https://github.com/user-attachments/assets/112f78f4-a254-47b7-855b-7665cc4af108" />
suppression :
<img width="698" height="505" alt="angular14" src="https://github.com/user-attachments/assets/ea1e54a5-e207-42e3-afaf-87a69f66e3aa" />
## 8.  Création du Service 

Pour structurer les données, j'ai défini un service qui centralise les requêtes HTTP. Cela permet de séparer la logique de récupération des données de l'affichage.

Génération du service : Utilisation de la commande ng g s services/product pour créer le ProductService.
<img width="663" height="488" alt="angular16" src="https://github.com/user-attachments/assets/d0f64985-2d1a-42be-a5cb-74bd5ebb17db" />
## 9.  Communication avec le Backend
Le service utilise le module HttpClient d'Angular pour envoyer des requêtes à une API externe.

Configuration du Service : Implémentation des méthodes getProducts() et deleteProduct() utilisant les verbes HTTP correspondants.

Connexion au serveur : On voit ici la configuration de l'URL du backend (généralement http://localhost:8083/products) pour récupérer les données réelles.
<img width="1091" height="551" alt="angular18" src="https://github.com/user-attachments/assets/ec9371f1-f78b-4397-8e38-e9252ab8bb10" />


