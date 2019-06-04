const { bgWhite, bgGreen, green } = require("chalk")

module.exports = class ProgressBar {
    constructor() {
        this.total
        this.current
        this.text
    }

    init(text, total) {
        this.text = text
        this.total = total
        this.current = 0
        console.log('\n' + this.text + ':')
        this.update(this.current)
    }

    update(current) {
        this.current = current
        const currentProgress = this.current / this.total
        this.draw(currentProgress)
    }

    draw(currentProgress) {
        const percentageProgress = (currentProgress * 100).toFixed(0)
        this.barLength = process.stdout.columns - 6 - this.current.toString().length - this.total.toString().length - percentageProgress.toString().length

        if(this.barLength > 30)  {
            this.barLength = 60
        }

        const filledBarLength = (currentProgress * this.barLength).toFixed(0)
        const emptyBarLength = this.barLength - filledBarLength

        const filledBar = this.getBar(filledBarLength, " ", bgGreen)
        const emptyBar = this.getBar(emptyBarLength, " ", bgWhite)

        process.stdout.clearLine()
        process.stdout.cursorTo(0)
        process.stdout.write(
            `${filledBar}${emptyBar} ${green.bold(percentageProgress + '%')} (${this.current}/${this.total})`
        )

        if(currentProgress == 1) {
            console.log('')
        }
    }

    getBar(length, char, color = a => a) {
        let str = ""
        for (let i = 0 ; i < length ; i++) {
            str += char
        }
        return color(str)
    }
}
