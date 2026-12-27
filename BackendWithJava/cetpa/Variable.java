public class Variable{
  String name;
  int age;
  public static void main(String[] args){
    Variable v1 = new Variable();
    v1.name = "Nisha";
    v1.age = 19;
    
    System.out.println(v1.name);
    System.out.println(v1.age);

    Variable v2 = new Variable();
    v2.name = "Nisha turk";
    v2.age = 19;

    System.out.println(v2.name);
    System.out.println(v2.age);

  }
}