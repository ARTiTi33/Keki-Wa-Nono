# Prompt pour Claude Code : site vitrine Keki Wa Nono

## Contexte

Tu vas construire un site vitrine pour une pâtissière artisanale. L'entreprise s'appelle **Keki Wa Nono**, ce qui signifie « les gâteaux de Nono » en swahili. C'est une activité familiale, tenue par Noémie, qui travaille sur commande depuis chez elle à Arès, sur le Bassin d'Arcachon. Elle est spécialisée dans les cookies, les biscuits secs, les meringues et les sablés personnalisés, à partir des recettes de sa grand-mère alsacienne.

Le site n'a pas vocation à vendre en ligne. Il doit faire découvrir les produits, raconter l'histoire de la marque et permettre de la contacter facilement.

## Objectif du design

Je veux un site qui ne ressemble pas à un template généré par IA. Il doit être simple, accessible, chaleureux, et surtout très joli. L'esthétique doit coller à l'univers de Noémie : gourmand, artisanal, familial, sans sophistication inutile ni surcharge. Elle n'aime pas se mettre en avant et déteste le « trop chargé ». La retenue et l'élégance priment sur les effets.

Le site doit donner faim et donner envie d'écrire un message.

## Direction artistique

### Palette

Base chaude et douce, inspirée de son compte Instagram :
- fond crème / beige papier comme couleur dominante
- vieux rose en accent doux
- tons terre chauds pour la profondeur : terracotta, ocre, caramel
- brun chocolat pour le texte principal, plus lisible qu'un noir pur

Interdits absolus : dégradés violets ou bleus, fonds blancs cliniques, accents froids. Reste dans une gamme terreuse et gourmande, cohérente d'un bout à l'autre. Une couleur dominante avec un accent net, pas une palette timide répartie uniformément.

Tu peux évoquer très subtilement l'origine africaine du nom, mais sans tomber dans le cliché : une touche possible est un motif géométrique discret en filigrane ou un liseré, jamais quelque chose de bruyant. Noémie veut du sobre.

### Typographie

Bannis les polices génériques : pas d'Inter, Roboto, Arial, system-ui, ni Space Grotesk. Choisis un couple de polices avec du caractère :
- un serif d'affichage chaleureux et légèrement rétro pour les titres, qui évoque l'artisanal et le fait main
- un corps de texte lisible et doux, serif humaniste ou sans-serif à empattements légers

Vise quelque chose qui rappelle une étiquette de confiserie soignée ou un carnet de recettes, pas une startup tech. Respecte la typographie française : espaces insécables avant les deux-points, points-virgules, points d'interrogation et d'exclamation, majuscules accentuées, guillemets français « ».

### Texture et atmosphère

Ne te contente pas d'aplats de couleur. Crée de la matière :
- un grain de papier subtil ou une texture crème en fond
- des formes organiques et arrondies plutôt que des cartes rectangulaires à ombre standard
- des ombres douces et chaudes, jamais des ombres grises ou bleutées
- de la respiration, des marges généreuses

### Mouvement

Anime avec parcimonie et intention. Un beau chargement de page avec des apparitions décalées vaut mieux que des micro-animations dispersées. Ajoute des états de survol soignés sur les produits et la galerie. Reste fluide, jamais tape-à-l'œil. Pas d'emoji nulle part.

## Stack technique

- Next.js 15 (App Router) et Tailwind CSS
- Framer Motion pour les animations
- déploiement prévu sur Vercel
- images optimisées via `next/image`
- formulaire de contact fonctionnel sans backend lourd : utilise un service simple comme Formspree ou Web3Forms, ou une route API Next qui envoie un mail. La soumission doit aboutir à un vrai envoi vers `kekiwanono@gmail.com`, pas un formulaire décoratif.

Le site peut être en une seule page à défilement fluide avec ancres de navigation, ou en quelques pages si tu juges que c'est plus clair. Priorité à la simplicité de navigation.

## Structure et contenu des sections

### 1. En-tête et navigation

Navigation légère et fixe ou semi-transparente : logo à gauche, ancres vers les sections (Histoire, Produits, Galerie, Contact), et un bouton de contact discret. Le nom Keki Wa Nono doit être immédiatement visible.

### 2. Hero

Section d'ouverture visuelle et gourmande. Mets en avant une belle photo de produit et le nom de la marque. Ajoute une accroche courte et un bouton d'appel à l'action qui mène au contact.

Accroche proposée, à ajuster : « Cookies, biscuits et douceurs faits maison, sur commande à Arès. »

### 3. L'histoire (avec la photo de Noémie)

Place cette section tôt, juste après le hero, avec une photo d'elle en bonne taille pour humaniser le site dès le début. C'est un point important : sa présence rend la marque attachante.

Texte prêt à intégrer, à valider avec elle :

> Keki Wa Nono, ça veut dire « les gâteaux de Nono » en swahili. Derrière ce nom, une histoire de famille : un père alsacien, une mère belge née et grandie en Afrique, et le goût des choses simples que l'on partage autour d'une table.
>
> À chaque Noël et à chaque anniversaire, il y avait les biscuits de ma grand-mère paternelle, les Bredele alsaciens, déclinés en mille versions. Depuis quelques années, je reprends ses recettes et je les fais vivre à ma façon.
>
> C'est ça, Keki Wa Nono : de la gourmandise sans chichi, faite maison, pensée pour réconforter.

Note : Noémie a écrit « bretelle » dans son brief, il s'agit très probablement des « Bredele » alsaciens. À confirmer avec elle avant publication.

### 4. Les produits

Présente les gammes de façon très visuelle, avec une photo pour chaque catégorie :
- **Cookies** : le produit phare, toutes tailles et tous formats. C'est ce qui fonctionne le mieux, mets-le en avant.
- **Biscuits secs**
- **Meringues**
- **Sablés personnalisés**
- **Sablés de Noël** : les recettes de la grand-mère, à mettre en avant pour les fêtes de fin d'année.

Affiche les tarifs uniquement pour les cookies classiques. Pour le reste, indique « sur devis » ou « nous consulter ». Prévois un emplacement clair où insérer les prix des cookies (Noémie les fournira).

Mentionne discrètement qu'une option sans gluten est à l'étude, sans en faire une offre ferme.

### 5. Galerie

Section très visuelle regroupant les réalisations. Noémie veut que le site respire le fait main et la gourmandise, donc soigne particulièrement cette partie : grille harmonieuse, effets de survol doux, photos mises en valeur. Prévois une structure facile à alimenter au fur et à mesure qu'elle envoie de nouvelles photos.

### 6. Avis clients

Prévois une section témoignages, avec deux ou trois emplacements en attente. Noémie va récupérer des retours d'anciennes commandes. Utilise des placeholders propres pour l'instant, faciles à remplacer.

### 7. Zone de livraison et localisation

Indique qu'elle est basée à Arès, sur le Bassin d'Arcachon, sans afficher l'adresse précise. Une carte centrée sur Arès ou sur le secteur du Bassin convient, mais pas d'épingle sur son domicile exact. Prévois un espace pour préciser plus tard une éventuelle zone de livraison.

Ne pas afficher d'horaires : elle n'a pas de boutique.

### 8. Contact

Cœur fonctionnel du site, puisqu'elle privilégie la mise en relation plutôt que la commande en ligne. Intègre :
- un formulaire de contact simple : nom, mail, message, et éventuellement un champ « type de demande » ou « occasion »
- le téléphone : 06 13 19 68 88
- le mail : kekiwanono@gmail.com
- le lien Instagram : https://www.instagram.com/kekiwanono/

Le formulaire doit réellement envoyer le message vers son adresse mail.

### 9. Pied de page et mentions légales

Rappel des coordonnées, lien Instagram, et mentions légales incluant le numéro SIRET : 99957343900018. Ne pas faire figurer l'adresse complète du domicile.

## Contraintes de confidentialité à respecter

- ne jamais afficher l'adresse précise (86 avenue de Bordeaux, 33740 Arès). Rester au niveau de la commune ou du Bassin.
- pas d'horaires d'ouverture.
- pas de prise de commande en ligne : uniquement mise en relation.

## Gestion des visuels

Le contenu disponible pour l'instant : quelques photos de produits, le logo, et une photo de Noémie. Le logo actuel a été fait sur Canva et sa qualité est moyenne, sa police est peu lisible.

- prévois un dossier clair, par exemple `/public/images`, avec des noms de fichiers explicites et des placeholders là où les visuels manquent, pour que le remplacement soit simple.
- intègre le logo tel quel pour l'instant, mais compose aussi un logotype typographique propre à partir du nom « Keki Wa Nono » comme solution de repli si la qualité du logo est trop faible. Ne reprends pas une police illisible : privilégie la lisibilité tout en gardant une évocation douce et chaleureuse.

## Qualité attendue

- entièrement responsive, pensé mobile d'abord, car la plupart des visiteuses viendront d'Instagram sur téléphone.
- accessible : contrastes suffisants, textes alternatifs sur les images, navigation au clavier.
- SEO local soigné : balises title et meta description, données Open Graph pour un beau partage sur les réseaux, mots-clés autour des cookies et biscuits artisanaux à Arès et sur le Bassin d'Arcachon.
- performances optimisées : images en `next/image`, chargement rapide.
- code propre, commenté aux endroits utiles, facile à reprendre pour ajouter des produits ou des photos plus tard.

## Ce que je veux au final

Un site chaleureux, gourmand et sobre, qui donne faim et donne envie de contacter Noémie. Il doit avoir un vrai parti pris esthétique cohérent, exécuté avec précision, et se distinguer clairement d'un template standard. La simplicité est un objectif, pas un défaut : mieux vaut une belle page épurée et bien composée qu'une accumulation d'effets.
