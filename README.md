# Blinkit Santa

**A Secret Santa you can send while you wait for your order.**

Blinkit Santa is a Christmas concept for a 10-minute delivery app. After you place an order, you can pick a free treat for one friend. It joins their next order of ₹199 or more, and your name stays secret until they place it. Then it's their turn to be someone's Santa.

> **Unofficial concept. Not made by or affiliated with Blinkit.** Products, prices, names and addresses are samples, and no payment is taken.

**[Try it in your browser](https://blinkit-santa.vercel.app)** · **[Watch the 2-minute video](https://blinkit-santa.vercel.app/blinkit-santa-order-to-reveal-jingle-bells.mp4)** · [Run the prototype](#run-it) · [Credits](#credits)

## What it looks like

| 1. Pick a treat | 2. Leave a clue | 3. Santa collects it |
| --- | --- | --- |
| ![Aditi's phone: three free treats to choose from](docs/1-pick.jpg) | ![Aditi's phone: the present is for Riya, with the clue "You owe me chai"](docs/2-clue.jpg) | ![Aditi's phone: Santa rides away on a reindeer scooter with the present](docs/3-santa.jpg) |
| **4. A friend gets a surprise** | **5. A gift, but no name** | **6. The reveal** |
| ![Riya's phone: a lock screen notification from her Secret Santa](docs/4-notification.jpg) | ![Riya's phone: gingerbread men and a clue, free with an order of ₹199 or more](docs/5-gift.jpg) | ![Riya's phone: the name tag shows that Aditi was the Santa](docs/6-reveal.jpg) |

## Blinkit's Secret Santa today

Blinkit's existing Secret Santa is made for groups.

| 1. Start | 2. Set up a group | 3. Invite everyone | 4. Wait for people to join |
| --- | --- | --- | --- |
| ![Blinkit's Secret Santa start screen, with a Create group button](docs/today-1-start.jpg) | ![A form asking for a group name, your name, and an exchange date and time](docs/today-2-details.jpg) | ![Group created, with a button to share the invite](docs/today-3-invite.jpg) | ![The group page, which says at least 3 members are needed to play](docs/today-4-members.jpg) |

Once enough people have joined, everyone is given someone to buy for, and Blinkit delivers the gift.

It works well for an office or a group of friends. But if you just want to surprise one person, you can't: **it needs at least three people**, and someone has to organise them.

## How my approach is different

I made it about **one friend**, and it starts **right after checkout**, when people are waiting for their order anyway.

| | Blinkit today | My approach |
| --- | --- | --- |
| **Where it starts** | You find the Christmas banner | It appears after you place an order |
| **Who it needs** | A group of at least three | You and one friend |
| **What you set up** | A group name, an exchange date and invites | Nothing. Pick a treat and a friend |
| **What you send** | A gift you buy | A free treat, or a bigger gift you pay for |
| **How it arrives** | Blinkit delivers it to them | It joins their next order |
| **What happens next** | The group swaps gifts | Your friend finds out it was you, then can be someone's Santa too |

## How it works

The demo follows two people: **Aditi**, who sends a present, and **Riya**, who gets it.

**Aditi sends a present**

1. She places an order. Santa arrives with it and drops off a present, which opens by itself.
2. She picks one of three free treats: gingerbread men, hot chocolate or popcorn. Bigger gifts are paid, from ₹149.
3. She picks a friend. Friends who aren't on Blinkit yet can be invited.
4. She can leave a clue, such as "You owe me chai".
5. The present is wrapped and tagged, and Santa takes it away.

**Riya finds out who sent it**

1. She gets a notification that doesn't say who the present is from.
2. She opens it and sees the treat and the clue. It's free with her next order of ₹199 or more, until 25 December.
3. The treat joins her order at checkout.
4. When she places the order, Santa brings the present back with a name tag inside: it was Aditi.
5. A thank-you goes to Aditi by itself, and Riya is asked to be someone's Santa next.

That last step is the loop: **every present can lead to another one.**

## Why it's designed this way

| Choice | What it should gain | What it costs |
| --- | --- | --- |
| One friend, not a group | Takes a few taps, with nothing to organise | Loses the fun of a whole group swapping gifts |
| Shown after checkout | Everyone who orders sees it, and it never gets in the way of paying | People who don't order never see it |
| Free with an order of ₹199 or more | Every free treat comes with an order, which helps cover its cost | It's less of a pure gift |
| The sender stays secret | Curiosity gives the friend a reason to order | An unnamed gift can look suspicious |
| Only three free treats | Quick to choose, and easier to stock | Less personal, though paid gifts add choice |
| Thank-you sent automatically | The sender always hears back | The friend can't write their own |

Some details that follow from this:

- **An unnamed gift shouldn't feel like a scam.** The present comes with a clue, says what's needed to get it, and has a clear way to stop these presents.
- **Paid gifts don't need a ₹199 order.** The sender has already paid, so the friend can order anything to get it.
- **Nobody has to sit through the animation.** Santa's pick-up can be skipped, and the app shows less movement to people who have asked their device for that.

## What it could do for the business

These are expectations, not results. The concept hasn't been tested with users.

- **More people use it.** It shows up after checkout, so nobody has to look for it.
- **New people join.** A free treat is a friend's reason to try the app, and then they're asked to send one too.
- **More orders.** Free treats need an order of ₹199 or more. Friends can also pay for bigger gifts, and brands could pay to be one of the treats.

**How I'd check it works**

1. How many orders lead to a treat being sent
2. How many friends place their first order
3. Extra sales, after paying for the treats

The first thing I'd test is the ₹199 amount: whether it puts people off, and what happens when it's lower.

## Questions people ask

- **If a paid gift is already paid for, why does the friend have to order?**<br>
  It travels with their next order, so there's no separate delivery to pay for. It can be any order, even a carton of milk. Ordering is also what reveals the name, so the surprise lasts until then.

  I also tried a version where the friend just taps "Deliver it to me". It's kinder to the friend, but Blinkit pays for an extra trip. I'd test both.

- **Who pays for delivery?**<br>
  Nobody pays extra for the present, because it comes with an order that's going out anyway. A small order still has the usual delivery charge.

- **Who pays for the free treats?**<br>
  Blinkit, or brands who want people to try their product. Each free treat needs an order of ₹199 or more, so it always comes with a sale. I don't have real cost figures, so whether it pays for itself is something to test.

- **What if the friend never orders?**<br>
  A free treat isn't sent, so there's no treat to pay for. For a paid gift, the sender gets their money back after 25 December.

- **Isn't this spam for people who aren't on Blinkit?**<br>
  They get one message, only because a friend chose them, and they can stop it with one tap.

- **Why does it need my contacts?**<br>
  Only to show which friends are on Blinkit. You can type a number instead. The prototype skips the permission step, but a real app would ask first, and you could say no.

- **Couldn't people abuse the free treats?**<br>
  Each one needs a real order of ₹199 or more, and a friend can only have one Secret Santa present waiting at a time. A real launch would need more limits, such as a cap per person.

- **How do you know people want this?**<br>
  I don't yet. It's a concept. I'd measure [the three things above](#what-it-could-do-for-the-business): treats sent, first orders from friends, and extra sales after paying for the treats.

- **What happens after Christmas?**<br>
  The same idea could work for Diwali, Valentine's Day or birthdays.

## Run it

The quickest way is the [live version](https://blinkit-santa.vercel.app). To run it on your own computer, you need [Node.js](https://nodejs.org). There is nothing to install.

```
node serve.mjs
```

Then open http://127.0.0.1:4173

**To see the whole story:** add something to the cart, place the order, send a treat to Riya, then tap **"Prototype: see Riya's phone"** to switch to her side.

## What's inside

It's built with plain HTML, CSS and JavaScript, with no frameworks.

| File | What it does |
| --- | --- |
| `index.html` | The page and the phone |
| `app.js` | The screens and the Secret Santa flow |
| `art.js`, `scooter.js` | Drawn artwork, including Santa and his scooter |
| `styles.css`, `tokens.css` | Layout, colours and animation |
| `img/` | Product photos and the present |
| `serve.mjs` | A small server for running it on your computer |

This is a prototype. Orders, messages and contacts are all pretend, and nothing is sent to anyone.

## Credits

- **Photos:** listed with their licences in [credits.html](credits.html).
- **Music in the video:** "Jingle Bells" by Kevin MacLeod ([incompetech.com](https://incompetech.com)), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Shortened and slowed slightly.
- **Blinkit's name, logo and app screenshots** belong to their owner.
