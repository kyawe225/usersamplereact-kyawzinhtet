export class Utilility {
  static IsEmpty(value: string | undefined) {
    if (value == "" || value == null || value == undefined) {
      return true;
    }
    return false;
  }
}
