print("Option 1: Multiply ")
print("Option 2: Divide ")
print("Optioin 3: Plus ")



def switch_case(argument):
    match argument:
        case 1:
            return "Option 1 selected"
        case 2:
            return "Option 2 selected"
        case 3:
            return "Option 3 selected"
        case _:
            return "Invalid option"

num = int(input("enter your option: "))

print(switch_case(num))

if num == 1: 
    print("You are going to use Multiply Operator: ")
    x = int(input("enter the value of x: "))
    y = int(input("enter the value of y: "))

    print("the final result is: ",x*y)

elif num == 2: 
    print("You are going to use Division Operator: ")
    x = int(input("enter the value of x: "))
    y = int(input("enter the value of y: "))

    print("the final result is: ",x/y)

elif num == 3: 
    print("You are going to use Addition Operator: ")
    x = int(input("enter the value of x: "))
    y = int(input("enter the value of y: "))

    print("the final result is: ", x+y)     

else: 
    print("you inputted a wrong number")

