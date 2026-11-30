print("Welcome to Python Pizza Deliveries!")

size = input("What size pizza do you want? S, M or L: ").lower()

bill = 0

if size == "s":
    bill += 15
elif size == "m":
    bill += 20
elif size == "l":
    bill += 25
else:
    print("Sorry, that's not a valid size.")
    exit()

pepperoni = input("Do you want pepperoni on your pizza? Y or N: ").lower()

if pepperoni != "y" and pepperoni != "n":
    print("Invalid input. Please enter Y or N.")
    exit()

extra_cheese = input("Do you want extra cheese? Y or N: ").lower()

if extra_cheese != "y" and extra_cheese != "n":
    print("Invalid input. Please enter Y or N.")
    exit()

if pepperoni == "y":
    if size == "s":
        bill += 2
    else:
        bill += 3

if extra_cheese == "y":
    bill += 1

print(f"Your final bill is: ${bill}.")